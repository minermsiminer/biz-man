// Load data from IndexedDB
async function loadData() {
    try {
        await loadFromStorage();
        // If no data loaded, use defaults
        if (Object.keys(canvasData).length === 0) {
            canvasData = { ...defaultData };
            await saveAllToStorage();
        } else {
            // Migrate existing textBlocks from strings to objects
            Object.keys(canvasData).forEach(canvasId => {
                if (canvasId !== 'overview' && canvasData[canvasId].modules) {
                    canvasData[canvasId].modules.forEach(module => {
                        if (module.textBlocks && Array.isArray(module.textBlocks)) {
                            module.textBlocks = module.textBlocks.map(block =>
                                typeof block === 'string' ? {title: '', content: block} : block
                            );
                        }
                    });
                }
            });
        }
    } catch (error) {
        console.error('Error loading data:', error);
        canvasData = { ...defaultData };
    }
}

let canvasData = {};

async function saveTextContent(element) {
    const canvasId = element.dataset.canvas;
    const moduleId = element.dataset.module;
    const content = element.innerHTML;

    const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
    if (module) {
        // Migrate old single content to textBlocks array
        if (!module.textBlocks && module.content) {
            module.textBlocks = [{title: '', content: module.content}];
        }
        if (!module.textBlocks) {
            module.textBlocks = [{title: '', content: ''}];
        }
        if (typeof module.textBlocks[0] === 'string') {
            module.textBlocks[0] = {title: '', content: module.textBlocks[0]};
        }
        module.textBlocks[0].content = content;
        await saveModule(canvasId, moduleId, module);
    }
}

async function saveTextBlock(element, blockIndex) {
    const canvasId = element.dataset.canvas;
    const moduleId = element.dataset.module;
    const content = element.innerHTML;

    const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
    if (module) {
        if (!module.textBlocks) module.textBlocks = [];
        if (typeof module.textBlocks[blockIndex] === 'string') {
            module.textBlocks[blockIndex] = {title: '', content: module.textBlocks[blockIndex]};
        }
        module.textBlocks[blockIndex].content = content;
        await saveModule(canvasId, moduleId, module);
    }
}

async function addTextBlock(canvasId, moduleId) {
    const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
    if (module) {
        if (!module.textBlocks) module.textBlocks = [];
        // Migrate existing string entries to objects
        module.textBlocks = module.textBlocks.map(block =>
            typeof block === 'string' ? {title: '', content: block} : block
        );
        module.textBlocks.push({title: '', content: ''});
        await saveModule(canvasId, moduleId, module);
        renderCurrentCanvas();
    }
}

async function deleteTextBlock(canvasId, moduleId, blockIndex) {
    const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
    if (module && module.textBlocks) {
        // Migrate existing string entries to objects before deletion
        module.textBlocks = module.textBlocks.map(block =>
            typeof block === 'string' ? {title: '', content: block} : block
        );
        module.textBlocks.splice(blockIndex, 1);
        await saveModule(canvasId, moduleId, module);
        renderCurrentCanvas();
    }
}

async function saveTableCell(element, rowIdx, cellIdx, tableIndex = 0) {
    const table = element.closest('table');
    const canvasId = table.dataset.canvas;
    const moduleId = table.dataset.module;
    const tableIdx = table.dataset.tableIndex || tableIndex;

    const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
    if (module && module.tables) {
        module.tables[tableIdx][rowIdx][cellIdx] = element.textContent;
        await saveModule(canvasId, moduleId, module);
    }
}

async function addTableRow(canvasId, moduleId, tableIndex = 0) {
    const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
    if (module && module.tables && module.tables[tableIndex]) {
        const colCount = module.tables[tableIndex][0].length;
        module.tables[tableIndex].push(new Array(colCount).fill(''));
        await saveModule(canvasId, moduleId, module);
        renderCurrentCanvas();
    }
}

async function addTableFromPaste(canvasId, moduleId) {
    const textarea = document.getElementById(`table-paste-${moduleId}`);
    const pasteData = textarea.value.trim();

    if (pasteData) {
        // Split by newlines first
        const rawRows = pasteData.split('\n').filter(row => row.trim());

        // Process each row - try tabs first, then fall back to pipes
        const rows = rawRows.map(row => {
            // Try tab separation first
            let cells = row.split('\t');
            if (cells.length === 1) {
                // Fall back to pipe separation
                cells = row.split('|');
            }
            return cells.map(cell => cell.trim());
        });

        const module = canvasData[canvasId].modules.find(m => m.id === moduleId);

        if (module) {
            if (!module.tables) module.tables = [];
            module.tables.push(rows);
            await saveModule(canvasId, moduleId, module);
            renderCurrentCanvas();
            textarea.value = '';
        }
    }
}

async function deleteTable(canvasId, moduleId, tableIndex) {
    const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
    if (module && module.tables) {
        module.tables.splice(tableIndex, 1);
        await saveModule(canvasId, moduleId, module);
        renderCurrentCanvas();
    }
}

function selectTable(tableElement, canvasId, moduleId, tableIndex) {
    // Remove selection from all tables in this module
    const moduleElement = tableElement.closest('.module');
    moduleElement.querySelectorAll('.selectable-table').forEach(table => {
        table.classList.remove('selected');
        const deleteBtn = table.querySelector('.table-delete-btn');
        if (deleteBtn) deleteBtn.style.display = 'none';
        const cellControls = table.querySelector('.cell-delete-controls');
        if (cellControls) cellControls.style.display = 'none';
    });

    // Add selection to clicked table
    tableElement.classList.add('selected');
    const deleteBtn = tableElement.querySelector('.table-delete-btn');
    if (deleteBtn) deleteBtn.style.display = 'block';
}

function selectTableCell(cellElement, rowIdx, cellIdx, canvasId, moduleId, tableIndex) {
    // Remove selection from all cells in this table
    const tableElement = cellElement.closest('.table-block');
    tableElement.querySelectorAll('td, th').forEach(cell => {
        cell.classList.remove('selected');
    });

    // Hide all row delete buttons in this table
    tableElement.querySelectorAll('.delete-row-btn').forEach(btn => {
        btn.style.display = 'none';
    });

    // Add selection to clicked cell
    cellElement.classList.add('selected');

    // Show delete controls
    const cellControls = tableElement.querySelector('.cell-delete-controls');
    if (cellControls) {
        cellControls.style.display = 'flex';
        window.selectedCellRow = rowIdx;
        window.selectedCellCol = cellIdx;
    }

    // Show row delete button for the selected row (if it's a data row)
    if (rowIdx > 0) {
        const row = cellElement.closest('tr');
        const deleteBtn = row.querySelector('.delete-row-btn');
        if (deleteBtn) {
            deleteBtn.style.display = 'block';
        }
    }
}

async function addTableColumn(canvasId, moduleId, tableIndex = 0) {
    const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
    if (module && module.tables && module.tables[tableIndex]) {
        const table = module.tables[tableIndex];
        const rowCount = table.length;

        // Add a new column to each row
        for (let i = 0; i < rowCount; i++) {
            table[i].push('');
        }

        await saveModule(canvasId, moduleId, module);
        renderCurrentCanvas();
    }
}

async function deleteTableRow(canvasId, moduleId, tableIndex = 0, rowIndex) {
    const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
    if (module && module.tables && module.tables[tableIndex]) {
        const table = module.tables[tableIndex];
        if (table.length > 1 && rowIndex >= 0 && rowIndex < table.length) {
            table.splice(rowIndex, 1);
            await saveModule(canvasId, moduleId, module);
            renderCurrentCanvas();
        }
    }
}

async function deleteTableColumn(canvasId, moduleId, tableIndex = 0, colIndex) {
    const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
    if (module && module.tables && module.tables[tableIndex]) {
        const table = module.tables[tableIndex];
        if (table[0].length > 1 && colIndex >= 0 && colIndex < table[0].length) {
            // Remove the column from each row
            for (let i = 0; i < table.length; i++) {
                table[i].splice(colIndex, 1);
            }
            await saveModule(canvasId, moduleId, module);
            renderCurrentCanvas();
        }
    }
}

async function addLink(canvasId, moduleId) {
    const titleInput = document.getElementById(`link-title-${moduleId}`);
    const urlInput = document.getElementById(`link-url-${moduleId}`);

    if (titleInput.value && urlInput.value) {
        const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
        if (module) {
            if (!module.links) module.links = [];
            module.links.push({ title: titleInput.value, url: urlInput.value });
            await saveModule(canvasId, moduleId, module);
            renderCurrentCanvas();
        }
    }
}

async function deleteLink(canvasId, moduleId, idx) {
    const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
    if (module && module.links) {
        module.links.splice(idx, 1);
        await saveModule(canvasId, moduleId, module);
        renderCurrentCanvas();
    }
}

async function addImage(canvasId, moduleId, input) {
    const file = input.files[0];
    if (file) {
        const result = await saveMedia(canvasId, moduleId, 'image', file);
        const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
        if (module) {
            if (!module.images) module.images = [];
            module.images.push(result.url);
            await saveModule(canvasId, moduleId, module);
            renderCurrentCanvas();
        }
    }
}

async function deleteImage(canvasId, moduleId, idx) {
    const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
    if (module && module.images) {
        module.images.splice(idx, 1);
        await saveModule(canvasId, moduleId, module);
        renderCurrentCanvas();
    }
}

async function addImageFromUrl(canvasId, moduleId) {
    const urlInput = document.getElementById(`image-url-${moduleId}`);
    const url = urlInput.value.trim();

    if (url) {
        const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
        if (module) {
            if (!module.images) module.images = [];
            module.images.push(url);
            await saveModule(canvasId, moduleId, module);
            renderCurrentCanvas();
        }
        urlInput.value = '';
    }
}

async function addAudio(canvasId, moduleId, input) {
    const file = input.files[0];
    if (file) {
        const result = await saveMedia(canvasId, moduleId, 'audio', file);
        const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
        if (module) {
            if (!module.audioFiles) module.audioFiles = [];
            module.audioFiles.push({
                name: file.name,
                data: result.url
            });
            await saveModule(canvasId, moduleId, module);
            renderCurrentCanvas();
        }
    }
}

async function deleteAudio(canvasId, moduleId, idx) {
    const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
    if (module && module.audioFiles) {
        module.audioFiles.splice(idx, 1);
        await saveModule(canvasId, moduleId, module);
        renderCurrentCanvas();
    }
}

async function addAudioFromUrl(canvasId, moduleId) {
    const urlInput = document.getElementById(`audio-url-${moduleId}`);
    const url = urlInput.value.trim();

    if (url) {
        const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
        if (module) {
            if (!module.audioFiles) module.audioFiles = [];
            module.audioFiles.push({
                name: url.split('/').pop() || 'External Audio',
                data: url
            });
            await saveModule(canvasId, moduleId, module);
            renderCurrentCanvas();
        }
        urlInput.value = '';
    }
}

async function addVideo(canvasId, moduleId, input) {
    const file = input.files[0];
    if (file) {
        const result = await saveMedia(canvasId, moduleId, 'video', file);
        const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
        if (module) {
            if (!module.videos) module.videos = [];
            module.videos.push(result.url);
            await saveModule(canvasId, moduleId, module);
            renderCurrentCanvas();
        }
    }
}

async function addVideoFromUrl(canvasId, moduleId) {
    const urlInput = document.getElementById(`video-url-${moduleId}`);
    const url = urlInput.value.trim();

    if (url) {
        const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
        if (module) {
            if (!module.videos) module.videos = [];
            module.videos.push(url);
            await saveModule(canvasId, moduleId, module);
            renderCurrentCanvas();
        }
        urlInput.value = '';
    }
}

async function deleteVideo(canvasId, moduleId, idx) {
    const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
    if (module && module.videos) {
        module.videos.splice(idx, 1);
        await saveModule(canvasId, moduleId, module);
        renderCurrentCanvas();
    }
}

async function addDocument(canvasId, moduleId) {
    const titleInput = document.getElementById(`doc-title-${moduleId}`);
    const urlInput = document.getElementById(`doc-url-${moduleId}`);

    if (titleInput.value && urlInput.value) {
        const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
        if (module) {
            if (!module.documents) module.documents = [];
            module.documents.push({ title: titleInput.value, url: urlInput.value });
            await saveModule(canvasId, moduleId, module);
            renderCurrentCanvas();
        }
        titleInput.value = '';
        urlInput.value = '';
    }
}

async function deleteDocument(canvasId, moduleId, idx) {
    const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
    if (module && module.documents) {
        module.documents.splice(idx, 1);
        await saveModule(canvasId, moduleId, module);
        renderCurrentCanvas();
    }
}

function exportData() {
    const dataStr = JSON.stringify(canvasData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);

    const exportFileDefaultName = 'business-canvas-data.json';

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
}

function importData() {
    document.getElementById('importFile').click();
}

async function handleImport(input) {
    const file = input.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = async function(e) {
            try {
                const importedData = JSON.parse(e.target.result);
                // Validate the imported data structure
                if (importedData && typeof importedData === 'object') {
                    canvasData = importedData;
                    await saveAllToStorage();
                    renderCurrentCanvas();
                    alert('Data imported successfully!');
                } else {
                    alert('Invalid data format. Please select a valid business canvas data file.');
                }
            } catch (error) {
                alert('Error importing data: ' + error.message);
            }
        };
        reader.readAsText(file);
    }
}

async function changeModuleType(canvasId, moduleId, newType) {
    const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
    if (module) {
        module.type = newType;

        // Initialize arrays for new types
        if (newType === 'table' && !module.tables) {
            module.tables = [[['Column 1', 'Column 2'], ['', '']]];
        }
        if (newType === 'links' && !module.links) {
            module.links = [];
        }
        if (newType === 'images' && !module.images) {
            module.images = [];
        }
        if (newType === 'audio' && !module.audioFiles) {
            module.audioFiles = [];
        }
        if (newType === 'video' && !module.videos) {
            module.videos = [];
        }
        if (newType === 'documents' && !module.documents) {
            module.documents = [];
        }
        if (newType === 'text' && !module.textBlocks) {
            module.textBlocks = [{title: '', content: ''}];
        }

        await saveModule(canvasId, moduleId, module);
        renderCurrentCanvas();
    }
}

async function addModule(canvasId) {
    const newModule = {
        id: `${canvasId}-${Date.now()}`,
        title: 'New Module',
        type: 'text',
        textBlocks: [{title: '', content: ''}],
        tables: []
    };

    canvasData[canvasId].modules.push(newModule);
    await saveModule(canvasId, newModule.id, newModule);
    renderCurrentCanvas();
}

function selectModule(moduleElement) {
    // Remove selection from all modules
    document.querySelectorAll('.module').forEach(m => m.classList.remove('selected'));
    // Add selection to clicked module
    moduleElement.classList.add('selected');
}

async function saveModuleTitle(canvasId, moduleId, titleElement) {
    const newTitle = titleElement.textContent.trim();
    if (newTitle) {
        const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
        if (module) {
            module.title = newTitle;
            await saveModule(canvasId, moduleId, module);
        }
    } else {
        // Restore original title if empty
        titleElement.textContent = canvasData[canvasId].modules.find(m => m.id === moduleId).title;
    }
}

async function deleteModule(canvasId, moduleId) {
    if (confirm('Are you sure you want to delete this module? This action cannot be undone.')) {
        canvasData[canvasId].modules = canvasData[canvasId].modules.filter(m => m.id !== moduleId);
        // Note: We don't need to save here since we're just removing from memory
        // The module will be gone from IndexedDB since we're not saving it back
        renderCurrentCanvas();
    }
}

async function deleteSelectedElement(canvasId, moduleId) {
    const module = canvasData[canvasId].modules.find(m => m.id === moduleId);
    if (!module) return;

    let deleted = false;
    const confirmMsg = 'Delete the last added element from this module?';

    if (confirm(confirmMsg)) {
        switch(module.type) {
            case 'text':
                if (module.textBlocks && module.textBlocks.length > 1) {
                    // Migrate existing string entries to objects before deletion
                    module.textBlocks = module.textBlocks.map(block =>
                        typeof block === 'string' ? {title: '', content: block} : block
                    );
                    module.textBlocks.pop();
                    deleted = true;
                }
                break;
            case 'table':
                if (module.tables && module.tables.length > 0) {
                    module.tables.pop();
                    deleted = true;
                }
                break;
            case 'links':
                if (module.links && module.links.length > 0) {
                    module.links.pop();
                    deleted = true;
                }
                break;
            case 'images':
                if (module.images && module.images.length > 0) {
                    module.images.pop();
                    deleted = true;
                }
                break;
            case 'audio':
                if (module.audioFiles && module.audioFiles.length > 0) {
                    module.audioFiles.pop();
                    deleted = true;
                }
                break;
            case 'video':
                if (module.videos && module.videos.length > 0) {
                    module.videos.pop();
                    deleted = true;
                }
                break;
            case 'documents':
                if (module.documents && module.documents.length > 0) {
                    module.documents.pop();
                    deleted = true;
                }
                break;
        }

        if (deleted) {
            await saveModule(canvasId, moduleId, module);
            renderCurrentCanvas();
        } else {
            alert('No elements to delete in this module.');
        }
    }
}
