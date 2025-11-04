// Initialize IndexedDB
const DB_NAME = 'BusinessCanvasDB';
const DB_VERSION = 3; // Increment version to force schema update
let db = null;

async function initDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            db = request.result;
            resolve(db);
        };

        request.onupgradeneeded = (event) => {
            db = event.target.result;

            // Delete old stores if they exist
            if (db.objectStoreNames.contains('modules')) {
                db.deleteObjectStore('modules');
            }
            if (db.objectStoreNames.contains('media')) {
                db.deleteObjectStore('media');
            }

            // Create new stores with simpler key structure
            // Store for canvas data: {id, data} where id is canvasId
            const canvasStore = db.createObjectStore('canvasData', { keyPath: 'id' });

            // Store for media files: {id, canvasId, moduleId, type, blob, filename, url}
            const mediaStore = db.createObjectStore('media', { keyPath: 'id', autoIncrement: true });
            mediaStore.createIndex('canvasModule', ['canvasId', 'moduleId'], { unique: false });
        };
    });
}

// Save module data
async function saveModule(canvasId, moduleId, moduleData) {
    if (!db) await initDB();

    // Load current canvas data
    const canvasData = await loadCanvasData(canvasId) || { id: canvasId, modules: [] };

    // Update or add the module
    const moduleIndex = canvasData.modules.findIndex(m => m.id === moduleId);
    if (moduleIndex >= 0) {
        canvasData.modules[moduleIndex] = moduleData;
    } else {
        canvasData.modules.push(moduleData);
    }

    // Save the entire canvas
    const transaction = db.transaction(['canvasData'], 'readwrite');
    const store = transaction.objectStore('canvasData');
    await store.put(canvasData);
}

// Load canvas data for a specific canvas
async function loadCanvasData(canvasId) {
    if (!db) await initDB();

    const transaction = db.transaction(['canvasData'], 'readonly');
    const store = transaction.objectStore('canvasData');
    const request = store.get(canvasId);

    return new Promise((resolve, reject) => {
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

// Load all canvas data
async function loadFromStorage() {
    if (!db) await initDB();

    const transaction = db.transaction(['canvasData'], 'readonly');
    const store = transaction.objectStore('canvasData');
    const request = store.getAll();

    return new Promise((resolve, reject) => {
        request.onsuccess = () => {
            const results = request.result;
            const canvases = {};

            results.forEach(canvas => {
                const defaultCanvas = defaultData[canvas.id];
                if (defaultCanvas) {
                    canvases[canvas.id] = {
                        title: defaultCanvas.title,
                        modules: canvas.modules || []
                    };
                } else {
                    canvases[canvas.id] = canvas;
                }
            });

            canvasData = canvases;
            resolve();
        };
        request.onerror = () => reject(request.error);
    });
}

// Save all canvas data to IndexedDB
async function saveAllToStorage() {
    if (!db) await initDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(['canvasData'], 'readwrite');
        const store = transaction.objectStore('canvasData');

        transaction.oncomplete = () => {
            resolve();
        };
        transaction.onerror = () => reject(transaction.error);

        // Clear existing data first
        store.clear();

        // Save each canvas
        for (const [canvasId, canvas] of Object.entries(canvasData)) {
            if (canvasId === 'overview') continue; // Skip overview

            if (!canvas.modules || !Array.isArray(canvas.modules)) {
                console.warn(`Canvas ${canvasId} missing modules array, skipping`);
                continue;
            }

            store.put({
                id: canvasId,
                modules: canvas.modules
            });
        }
    });
}

// Save media file (images, audio, etc.)
async function saveMedia(canvasId, moduleId, type, file) {
    if (!db) await initDB();

    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = async (e) => {
            const transaction = db.transaction(['media'], 'readwrite');
            const store = transaction.objectStore('media');

            const mediaData = {
                canvasId: canvasId,
                moduleId: moduleId,
                type: type,
                blob: e.target.result,
                filename: file.name,
                url: e.target.result // For backward compatibility
            };

            const request = store.add(mediaData);
            request.onsuccess = () => resolve({ id: request.result, blob: e.target.result, filename: file.name, url: e.target.result });
            request.onerror = () => reject(request.error);
        };
        reader.readAsDataURL(file);
    });
}

// Load media files for a specific canvas and module
async function loadMedia(canvasId, moduleId) {
    if (!db) await initDB();

    const transaction = db.transaction(['media'], 'readonly');
    const store = transaction.objectStore('media');
    const index = store.index('canvasModule');
    const request = index.getAll([canvasId, moduleId]);

    return new Promise((resolve, reject) => {
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

// Clear all storage
async function clearStorage() {
    if (!db) await initDB();

    // Count items before clearing
    const canvasTransaction = db.transaction(['canvasData'], 'readonly');
    const canvasStore = canvasTransaction.objectStore('canvasData');
    const canvasCount = await new Promise(resolve => {
        const request = canvasStore.count();
        request.onsuccess = () => resolve(request.result);
    });

    const mediaTransaction = db.transaction(['media'], 'readonly');
    const mediaStore = mediaTransaction.objectStore('media');
    const mediaCount = await new Promise(resolve => {
        const request = mediaStore.count();
        request.onsuccess = () => resolve(request.result);
    });


    // Clear IndexedDB
    const clearTransaction = db.transaction(['canvasData', 'media'], 'readwrite');
    await clearTransaction.objectStore('canvasData').clear();
    await clearTransaction.objectStore('media').clear();

    // Also clear localStorage
    localStorage.removeItem('businessCanvasData');
    localStorage.removeItem('moduleCanvasPositions');
    localStorage.removeItem('moduleCanvasTags');

    // Reset canvasData to default structure only (no content)
    canvasData = {};
    // Initialize with default structure but empty modules
    Object.keys(defaultData).forEach(canvasId => {
        canvasData[canvasId] = {
            title: defaultData[canvasId].title,
            modules: []
        };
    });

    alert(`Storage cleared! Removed ${canvasCount} canvas entries and ${mediaCount} media files. Refresh the page.`);
}

// Migrate from localStorage to IndexedDB
async function migrateFromLocalStorage() {
    const stored = localStorage.getItem('businessCanvasData');
    if (!stored) return;

    try {
        const data = JSON.parse(stored);

        // Validate data structure before migration
        if (!data || typeof data !== 'object') {
            console.warn('Invalid data structure in localStorage, skipping migration');
            return;
        }

        // Ensure each canvas has modules array
        for (const [canvasId, canvas] of Object.entries(data)) {
            if (!canvas.modules || !Array.isArray(canvas.modules)) {
                console.warn(`Canvas ${canvasId} missing modules array, skipping`);
                continue;
            }

            // Ensure each module has required properties
            canvas.modules = canvas.modules.filter(module => {
                if (!module.id) {
                    console.warn('Module missing id, skipping:', module);
                    return false;
                }
                return true;
            });
        }

        canvasData = data;

        // Save to IndexedDB
        await saveAllToStorage();

        // Clear localStorage
        localStorage.removeItem('businessCanvasData');

    } catch (error) {
        console.error('Migration failed:', error);
    }
}