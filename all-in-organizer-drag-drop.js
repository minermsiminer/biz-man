// FIXED: Module selection + Element drag and drop working together
// Replace the drag section in all-in-organizer-edit.js

let draggedModule = null;
let draggedTextBlock = null;
let draggedTable = null;
let draggedLink = null;
let draggedImage = null;
let draggedAudio = null;
let draggedVideo = null;
let draggedDocument = null;

// MODULE DRAG - Only from module header
function handleModuleDragStart(event) {
    event.stopPropagation();
    
    const moduleElement = event.target.closest('.module');
    draggedModule = {
        canvasId: moduleElement.dataset.canvasId,
        moduleId: moduleElement.dataset.moduleId
    };
    
    moduleElement.classList.add('dragging');
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', 'module');
}

function handleModuleDragEnd(event) {
    const moduleElement = event.target.closest('.module');
    if (moduleElement) moduleElement.classList.remove('dragging');
    draggedModule = null;
}

// TEXT BLOCK DRAG
function handleTextBlockDragStart(event, canvasId, moduleId, blockIndex) {
    event.stopPropagation();

    draggedTextBlock = {
        canvasId: canvasId,
        moduleId: moduleId,
        blockIndex: blockIndex
    };

    // Find the text item element and add dragging class
    const textItem = event.target.closest('.text-item');
    if (textItem) {
        textItem.classList.add('dragging');
        // Set the drag image to be the element itself to avoid duplication
        event.dataTransfer.setDragImage(textItem, event.offsetX || 0, event.offsetY || 0);
    }

    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', 'textblock');
}

function handleTextBlockDragEnd(event) {
    event.target.classList.remove('dragging');
    draggedTextBlock = null;
}

// TABLE DRAG
function handleTableDragStart(event, canvasId, moduleId, tableIndex) {
    event.stopPropagation();

    draggedTable = {
        canvasId: canvasId,
        moduleId: moduleId,
        tableIndex: tableIndex
    };

    // Find the table block element and add dragging class
    const tableBlock = event.target.closest('.table-block');
    if (tableBlock) {
        tableBlock.classList.add('dragging');
        // Set the drag image to be the element itself to avoid duplication
        event.dataTransfer.setDragImage(tableBlock, event.offsetX || 0, event.offsetY || 0);
    }

    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', 'table');
}

function handleTableDragEnd(event) {
    // Find the table block element and remove dragging class
    const tableBlock = event.target.closest('.table-block');
    if (tableBlock) {
        tableBlock.classList.remove('dragging');
    }
    draggedTable = null;
}

// LINK DRAG
function handleLinkDragStart(event, canvasId, moduleId, linkIndex) {
    event.stopPropagation();

    draggedLink = {
        canvasId: canvasId,
        moduleId: moduleId,
        linkIndex: linkIndex
    };

    // Find the link item element and add dragging class
    const linkItem = event.target.closest('.link-item');
    if (linkItem) {
        linkItem.classList.add('dragging');
        // Set the drag image to be the element itself to avoid duplication
        event.dataTransfer.setDragImage(linkItem, event.offsetX || 0, event.offsetY || 0);
    }

    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', 'link');
}

function handleLinkDragEnd(event) {
    event.target.classList.remove('dragging');
    draggedLink = null;
}

// IMAGE DRAG
function handleImageDragStart(event, canvasId, moduleId, imageIndex) {
    event.stopPropagation();

    draggedImage = {
        canvasId: canvasId,
        moduleId: moduleId,
        imageIndex: imageIndex
    };

    // Find the image item element and add dragging class
    const imageItem = event.target.closest('.image-item');
    if (imageItem) {
        imageItem.classList.add('dragging');
        // Set the drag image to be the element itself to avoid duplication
        event.dataTransfer.setDragImage(imageItem, event.offsetX || 0, event.offsetY || 0);
    }

    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', 'image');
}

function handleImageDragEnd(event) {
    // Find the image item element and remove dragging class
    const imageItem = event.target.closest('.image-item');
    if (imageItem) {
        imageItem.classList.remove('dragging');
    }
    draggedImage = null;
}

// AUDIO DRAG
function handleAudioDragStart(event, canvasId, moduleId, audioIndex) {
    event.stopPropagation();

    draggedAudio = {
        canvasId: canvasId,
        moduleId: moduleId,
        audioIndex: audioIndex
    };

    // Find the audio item element and add dragging class
    const audioItem = event.target.closest('.audio-item');
    if (audioItem) {
        audioItem.classList.add('dragging');
        // Set the drag image to be the element itself to avoid duplication
        event.dataTransfer.setDragImage(audioItem, event.offsetX || 0, event.offsetY || 0);
    }

    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', 'audio');
}

function handleAudioDragEnd(event) {
    // Find the audio item element and remove dragging class
    const audioItem = event.target.closest('.audio-item');
    if (audioItem) {
        audioItem.classList.remove('dragging');
    }
    draggedAudio = null;
}

// VIDEO DRAG
function handleVideoDragStart(event, canvasId, moduleId, videoIndex) {
    event.stopPropagation();

    draggedVideo = {
        canvasId: canvasId,
        moduleId: moduleId,
        videoIndex: videoIndex
    };

    // Find the video item element and add dragging class
    const videoItem = event.target.closest('.video-item');
    if (videoItem) {
        videoItem.classList.add('dragging');
        // Set the drag image to be the element itself to avoid duplication
        event.dataTransfer.setDragImage(videoItem, event.offsetX || 0, event.offsetY || 0);
    }

    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', 'video');
}

function handleVideoDragEnd(event) {
    // Find the video item element and remove dragging class
    const videoItem = event.target.closest('.video-item');
    if (videoItem) {
        videoItem.classList.remove('dragging');
    }
    draggedVideo = null;
}

// DOCUMENT DRAG
function handleDocumentDragStart(event, canvasId, moduleId, documentIndex) {
    event.stopPropagation();

    draggedDocument = {
        canvasId: canvasId,
        moduleId: moduleId,
        documentIndex: documentIndex
    };

    // Find the document item element and add dragging class
    const documentItem = event.target.closest('.document-item');
    if (documentItem) {
        documentItem.classList.add('dragging');
        // Set the drag image to be the element itself to avoid duplication
        event.dataTransfer.setDragImage(documentItem, event.offsetX || 0, event.offsetY || 0);
    }

    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', 'document');
}

function handleDocumentDragEnd(event) {
    // Find the document item element and remove dragging class
    const documentItem = event.target.closest('.document-item');
    if (documentItem) {
        documentItem.classList.remove('dragging');
    }
    draggedDocument = null;
}

// NAV DROP (sidebar)
function handleNavDragOver(event) {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    event.target.classList.add('drag-over');
}

function handleNavDrop(event) {
    event.preventDefault();
    event.target.classList.remove('drag-over');
    
    const targetCanvasId = event.target.dataset.canvas;
    
    if (draggedModule && targetCanvasId) {
        moveModuleToCanvas(draggedModule.canvasId, draggedModule.moduleId, targetCanvasId);
    }
}

// MODULE DROP (for elements)
function handleModuleDragOver(event) {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    
    let targetModule = event.currentTarget;
    if (!targetModule.classList.contains('module')) {
        targetModule = event.currentTarget.closest('.module');
    }
    
    if (targetModule && (draggedTextBlock || draggedTable || draggedLink || draggedImage || draggedAudio || draggedVideo || draggedDocument)) {
        targetModule.classList.add('drag-over');
        document.querySelectorAll('.module').forEach(m => m.classList.remove('selected'));
        targetModule.classList.add('selected');
    }
}

function handleModuleDragLeave(event) {
    let targetModule = event.currentTarget;
    if (!targetModule.classList.contains('module')) {
        targetModule = event.currentTarget.closest('.module');
    }
    
    if (targetModule) {
        targetModule.classList.remove('drag-over');
        if (draggedTextBlock || draggedTable || draggedLink || draggedImage || draggedAudio || draggedVideo || draggedDocument) {
            targetModule.classList.remove('selected');
        }
    }
}

function handleModuleDrop(event) {
    event.preventDefault();
    event.stopPropagation();
    
    let targetModule = event.currentTarget;
    if (!targetModule.classList.contains('module')) {
        targetModule = event.currentTarget.closest('.module');
    }
    
    if (targetModule) {
        targetModule.classList.remove('drag-over');
    }
    
    const targetModuleId = targetModule ? targetModule.dataset.moduleId : null;
    const targetCanvasId = targetModule ? targetModule.dataset.canvasId : null;
    
    if (!targetModuleId || !targetCanvasId) return;
    
    if (draggedTextBlock) {
        moveTextBlockToModule(draggedTextBlock.canvasId, draggedTextBlock.moduleId, draggedTextBlock.blockIndex, targetCanvasId, targetModuleId);
    } else if (draggedTable) {
        moveTableToModule(draggedTable.canvasId, draggedTable.moduleId, draggedTable.tableIndex, targetCanvasId, targetModuleId);
    } else if (draggedLink) {
        moveLinkToModule(draggedLink.canvasId, draggedLink.moduleId, draggedLink.linkIndex, targetCanvasId, targetModuleId);
    } else if (draggedImage) {
        moveImageToModule(draggedImage.canvasId, draggedImage.moduleId, draggedImage.imageIndex, targetCanvasId, targetModuleId);
    } else if (draggedAudio) {
        moveAudioToModule(draggedAudio.canvasId, draggedAudio.moduleId, draggedAudio.audioIndex, targetCanvasId, targetModuleId);
    } else if (draggedVideo) {
        moveVideoToModule(draggedVideo.canvasId, draggedVideo.moduleId, draggedVideo.videoIndex, targetCanvasId, targetModuleId);
    } else if (draggedDocument) {
        moveDocumentToModule(draggedDocument.canvasId, draggedDocument.moduleId, draggedDocument.documentIndex, targetCanvasId, targetModuleId);
    }
    
    document.querySelectorAll('.module').forEach(m => m.classList.remove('selected'));
}

// MODULE SELECTION - Only when clicking on module background/header
function selectModule(element) {
    // Only select if clicking on the module itself, not child elements
    if (element.classList.contains('module')) {
        document.querySelectorAll('.module').forEach(m => m.classList.remove('selected'));
        element.classList.add('selected');
    }
}

// MOVE FUNCTIONS
async function moveModuleToCanvas(sourceCanvasId, moduleId, targetCanvasId) {
    if (sourceCanvasId === targetCanvasId) return;

    const sourceCanvas = canvasData[sourceCanvasId];
    const moduleIndex = sourceCanvas.modules.findIndex(m => m.id === moduleId);

    if (moduleIndex === -1) return;

    const module = sourceCanvas.modules[moduleIndex];
    sourceCanvas.modules.splice(moduleIndex, 1);

    if (!canvasData[targetCanvasId].modules) {
        canvasData[targetCanvasId].modules = [];
    }
    canvasData[targetCanvasId].modules.push(module);

    await saveAllToStorage();

    // Update navigation item counts after move
    updateNavItemCounts();

    if (currentCanvas === sourceCanvasId || currentCanvas === targetCanvasId) {
        renderCurrentCanvas();
    }

    if (sourceCanvas.modules.length === 0 && currentCanvas === sourceCanvasId) {
        navigateToCanvas('overview');
    }
}

// Function to update navigation item counts
function updateNavItemCounts() {
    document.querySelectorAll('.nav-item').forEach(item => {
        const canvasId = item.dataset.canvas;
        if (canvasId && canvasId !== 'overview' && canvasData[canvasId]) {
            const moduleCount = canvasData[canvasId].modules ? canvasData[canvasId].modules.length : 0;
            // Update the text content to include count
            const baseText = getCanvasBaseName(canvasId);
            item.textContent = moduleCount > 0 ? `${baseText} (${moduleCount})` : baseText;
        }
    });
}

// Helper function to get base canvas name
function getCanvasBaseName(canvasId) {
    const nameMap = {
        'strategy': '🎯 Strategy',
        'course-backend': '📚 Course Backend',
        'acquisition': '📈 Acquisition',
        'course-frontend': '🖥️ Course Frontend',
        'operations': '⚙️ Operations'
    };
    return nameMap[canvasId] || canvasId;
}

async function moveTextBlockToModule(sourceCanvasId, sourceModuleId, blockIndex, targetCanvasId, targetModuleId) {
    if (sourceCanvasId === targetCanvasId && sourceModuleId === targetModuleId) return;
    
    const sourceModule = canvasData[sourceCanvasId].modules.find(m => m.id === sourceModuleId);
    if (!sourceModule || !sourceModule.textBlocks || blockIndex >= sourceModule.textBlocks.length) return;
    
    const targetModule = canvasData[targetCanvasId].modules.find(m => m.id === targetModuleId);
    if (!targetModule) return;
    
    if (!targetModule.textBlocks) targetModule.textBlocks = [];
    
    sourceModule.textBlocks = sourceModule.textBlocks.map(block =>
        typeof block === 'string' ? {title: '', content: block} : block
    );
    targetModule.textBlocks = targetModule.textBlocks.map(block =>
        typeof block === 'string' ? {title: '', content: block} : block
    );
    
    const textBlock = sourceModule.textBlocks[blockIndex];
    sourceModule.textBlocks.splice(blockIndex, 1);
    targetModule.textBlocks.push(textBlock);
    
    if (targetModule.type !== 'text') targetModule.type = 'text';
    
    await saveAllToStorage();
    
    if (currentCanvas === sourceCanvasId || currentCanvas === targetCanvasId) {
        renderCurrentCanvas();
    }
}

async function moveTableToModule(sourceCanvasId, sourceModuleId, tableIndex, targetCanvasId, targetModuleId) {
    if (sourceCanvasId === targetCanvasId && sourceModuleId === targetModuleId) return;
    
    const sourceModule = canvasData[sourceCanvasId].modules.find(m => m.id === sourceModuleId);
    if (!sourceModule || !sourceModule.tables || tableIndex >= sourceModule.tables.length) return;
    
    const targetModule = canvasData[targetCanvasId].modules.find(m => m.id === targetModuleId);
    if (!targetModule) return;
    
    if (!targetModule.tables) targetModule.tables = [];
    
    const table = sourceModule.tables[tableIndex];
    sourceModule.tables.splice(tableIndex, 1);
    targetModule.tables.push(table);
    
    if (targetModule.type !== 'table') targetModule.type = 'table';
    
    await saveAllToStorage();
    
    if (currentCanvas === sourceCanvasId || currentCanvas === targetCanvasId) {
        renderCurrentCanvas();
    }
}

async function moveLinkToModule(sourceCanvasId, sourceModuleId, linkIndex, targetCanvasId, targetModuleId) {
    if (sourceCanvasId === targetCanvasId && sourceModuleId === targetModuleId) return;
    
    const sourceModule = canvasData[sourceCanvasId].modules.find(m => m.id === sourceModuleId);
    if (!sourceModule || !sourceModule.links || linkIndex >= sourceModule.links.length) return;
    
    const targetModule = canvasData[targetCanvasId].modules.find(m => m.id === targetModuleId);
    if (!targetModule) return;
    
    if (!targetModule.links) targetModule.links = [];
    
    const link = sourceModule.links[linkIndex];
    sourceModule.links.splice(linkIndex, 1);
    targetModule.links.push(link);
    
    if (targetModule.type !== 'links') targetModule.type = 'links';
    
    await saveAllToStorage();
    
    if (currentCanvas === sourceCanvasId || currentCanvas === targetCanvasId) {
        renderCurrentCanvas();
    }
}

async function moveImageToModule(sourceCanvasId, sourceModuleId, imageIndex, targetCanvasId, targetModuleId) {
    if (sourceCanvasId === targetCanvasId && sourceModuleId === targetModuleId) return;
    
    const sourceModule = canvasData[sourceCanvasId].modules.find(m => m.id === sourceModuleId);
    if (!sourceModule || !sourceModule.images || imageIndex >= sourceModule.images.length) return;
    
    const targetModule = canvasData[targetCanvasId].modules.find(m => m.id === targetModuleId);
    if (!targetModule) return;
    
    if (!targetModule.images) targetModule.images = [];
    
    const image = sourceModule.images[imageIndex];
    sourceModule.images.splice(imageIndex, 1);
    targetModule.images.push(image);
    
    if (targetModule.type !== 'images') targetModule.type = 'images';
    
    await saveAllToStorage();
    
    if (currentCanvas === sourceCanvasId || currentCanvas === targetCanvasId) {
        renderCurrentCanvas();
    }
}

async function moveAudioToModule(sourceCanvasId, sourceModuleId, audioIndex, targetCanvasId, targetModuleId) {
    if (sourceCanvasId === targetCanvasId && sourceModuleId === targetModuleId) return;
    
    const sourceModule = canvasData[sourceCanvasId].modules.find(m => m.id === sourceModuleId);
    if (!sourceModule || !sourceModule.audioFiles || audioIndex >= sourceModule.audioFiles.length) return;
    
    const targetModule = canvasData[targetCanvasId].modules.find(m => m.id === targetModuleId);
    if (!targetModule) return;
    
    if (!targetModule.audioFiles) targetModule.audioFiles = [];
    
    const audio = sourceModule.audioFiles[audioIndex];
    sourceModule.audioFiles.splice(audioIndex, 1);
    targetModule.audioFiles.push(audio);
    
    if (targetModule.type !== 'audio') targetModule.type = 'audio';
    
    await saveAllToStorage();
    
    if (currentCanvas === sourceCanvasId || currentCanvas === targetCanvasId) {
        renderCurrentCanvas();
    }
}

async function moveVideoToModule(sourceCanvasId, sourceModuleId, videoIndex, targetCanvasId, targetModuleId) {
    if (sourceCanvasId === targetCanvasId && sourceModuleId === targetModuleId) return;
    
    const sourceModule = canvasData[sourceCanvasId].modules.find(m => m.id === sourceModuleId);
    if (!sourceModule || !sourceModule.videos || videoIndex >= sourceModule.videos.length) return;
    
    const targetModule = canvasData[targetCanvasId].modules.find(m => m.id === targetModuleId);
    if (!targetModule) return;
    
    if (!targetModule.videos) targetModule.videos = [];
    
    const video = sourceModule.videos[videoIndex];
    sourceModule.videos.splice(videoIndex, 1);
    targetModule.videos.push(video);
    
    if (targetModule.type !== 'video') targetModule.type = 'video';
    
    await saveAllToStorage();
    
    if (currentCanvas === sourceCanvasId || currentCanvas === targetCanvasId) {
        renderCurrentCanvas();
    }
}

async function moveDocumentToModule(sourceCanvasId, sourceModuleId, documentIndex, targetCanvasId, targetModuleId) {
    if (sourceCanvasId === targetCanvasId && sourceModuleId === targetModuleId) return;
    
    const sourceModule = canvasData[sourceCanvasId].modules.find(m => m.id === sourceModuleId);
    if (!sourceModule || !sourceModule.documents || documentIndex >= sourceModule.documents.length) return;
    
    const targetModule = canvasData[targetCanvasId].modules.find(m => m.id === targetModuleId);
    if (!targetModule) return;
    
    if (!targetModule.documents) targetModule.documents = [];
    
    const document = sourceModule.documents[documentIndex];
    sourceModule.documents.splice(documentIndex, 1);
    targetModule.documents.push(document);
    
    if (targetModule.type !== 'documents') targetModule.type = 'documents';
    
    await saveAllToStorage();
    
    if (currentCanvas === sourceCanvasId || currentCanvas === targetCanvasId) {
        renderCurrentCanvas();
    }
}

// ============================================
// HTML CHANGES NEEDED IN YOUR INDEX.HTML FILE:
// ============================================
// 
// 1. In renderModule function, REMOVE onclick from main module div:
//    Change: <div class="module" ... onclick="selectModule(this)" ...>
//    To: <div class="module" ... >
//
// 2. In renderModule function, ADD ondragstart ONLY to .module-header:
//    Find: <div class="module-header" onclick="selectModule(this.closest('.module'))">
//    Change to: <div class="module-header" draggable="true" ondragstart="handleModuleDragStart(event)" ondragend="handleModuleDragEnd(event)" onclick="selectModule(this.closest('.module'))">
//
// That's it! Now:
// - Module header = drag to move module between domains + click to select
// - Module elements = click to open preview, drag to move between modules
// - All buttons/inputs work normally