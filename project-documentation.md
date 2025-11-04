# Business Domain System - Complete Documentation

## Project Overview

The Business Domain System is a single-page web application that provides a visual workspace for organizing and managing all aspects of a consulting business. The system uses a multi-domain approach where each domain represents a different operational area of the business, with visual connections showing how these areas relate to each other.

### System Hierarchy
- **Domains**: Main business areas (Strategy, Course Backend, etc.)
- **Modules**: Content containers within each domain
- **Elements**: Individual content pieces (text blocks, images, links, etc.) within modules
- **Categories**: Content types that group elements (text, images, links, etc.)

## Technical Stack

- **Frontend**: Pure HTML, CSS, JavaScript (no frameworks required)
- **Storage**: Browser IndexedDB (upgraded from localStorage for better performance and larger data capacity)
- **File Handling**: FileReader API for images, audio, and video (base64 encoding)
- **URL Support**: External links for all media types (images, audio, video, documents)
- **Future Planned**: Cloud storage integration (Google Drive, Sheets, Docs)

## Architecture

### File Structure
- **Main Domain View**: `index.html` - Primary workspace with module cards and domain navigation
- **Module View**: `all-in-organizer-module-view.html` - Interactive workspace for arranging content elements
- **Styles**: `all-in-organizer.css` - Shared styling for both interfaces
- **Documentation**: `project-documentation.md` - This file
- No external dependencies, no server-side code required

### Data Storage
- **Storage System**: IndexedDB (upgraded from localStorage for better performance and larger capacity)
- **Storage Key**: `businessCanvasData`
- **Storage Type**: Browser IndexedDB (persistent across sessions, larger capacity than localStorage)
- **Data Format**: JSON
- **Auto-save**: Triggered on content changes (blur events, file uploads, deletions)
- **Migration**: Automatic migration from localStorage to IndexedDB on first load

### Storage Schema
```json
{
  "canvasName": {
    "title": "Canvas Display Title",
    "modules": [
      {
        "id": "unique-module-id",
        "title": "Module Title",
        "type": "text|table|links|images|audio|video|documents",
        "content": "text content (for text type - legacy)",
        "textBlocks": [
          {
            "title": "Optional Block Title",
            "content": "Rich HTML content with formatting"
          }
        ], // for text type (object format with title and content)
        "tableData": [[]], // for table type (legacy)
        "tables": [[]], // for table type (new multi-table support)
        "links": [], // for links type
        "images": [], // URLs or base64 strings for images type
        "audioFiles": [], // {name, data} for audio type
        "videos": [], // URLs or base64 strings for video type
        "documents": [], // {title, url} for documents type
        "relations": ["other-module-id"] // connection references
      }
    ]
  }
}
```

## Interface Structure

The system has two distinct interfaces that work together:

### Main Domain Interface (`index.html`)
**Purpose**: Primary workspace for organizing and managing modules across all business domains
- **Navigation**: Sidebar with 6 domain categories (Overview, Strategy, Course Backend, etc.)
- **Content**: Module cards showing content previews and type selectors
- **Interaction**: Direct editing, type switching, module management
- **Access to Module View**: Click "🎨 Open Module View" button on any module

### Module View Interface (`all-in-organizer-module-view.html`)
**Purpose**: Interactive workspace for arranging and connecting individual content elements
- **Content**: Individual content pieces (text blocks, images, links) as draggable elements
- **Features**: Drag-and-drop positioning, tagging system, visual connection lines
- **Interaction**: Element arrangement, relationship creation, detailed content organization
- **Navigation**: "🎨 Domain View" button returns to main domain interface

### Domain Categories (6 Total)

1. **Overview Domain** (Special)
    - Purpose: Visual map showing all domains and their relationships
    - Does not contain editable modules
    - Provides navigation to other domains
    - Displays key relationship connections

#### Text Cards Display in Main Modules
- **Text Content Preview**: Text modules now display content as cards in the main domain view
- **Card Layout**: Each text block appears as a separate card with border and background
- **Editable Titles**: Text blocks can have individual titles displayed in cyan color
- **Rich Text Support**: Preserves formatting including bold, italic, lists, and links
- **Interactive Editing**: Click any text card to open full-screen edit modal
- **Full-Screen Modal**: Immersive editing experience with module name editing capability
- **Block Management**: Add new text blocks or delete individual blocks with overlay buttons
- **Visual Hierarchy**: Cards stack vertically with proper spacing and typography
- **Automatic Migration**: Existing text data automatically converted to new object format

2. **Strategy Domain** (`strategy`)
    - Purpose: Business strategy elements
    - Contains: Target audience, pricing model, marketing strategy, niche research
    - Key Module: Target Audience (connects to all other domains)

3. **Course Backend Domain** (`course-backend`)
    - Purpose: Course structure and content planning
    - Contains: Course structure, stages, content materials, learning resources
    - Receives: Customer data from Strategy domain

4. **Customer Acquisition Domain** (`acquisition`)
    - Purpose: Lead generation and customer acquisition strategies
    - Contains: Lead generation, funnel design, campaigns, content creation, post scheduling
    - Receives: Target audience from Strategy, Customer profile from Course Backend

5. **Course Frontend Domain** (`course-frontend`)
    - Purpose: User-facing course interface and setup
    - Contains: Landing pages, platform configuration, user interface, accounts, admin pages
    - Receives: Customer data from Strategy and Acquisition

6. **Operations & Delivery Domain** (`operations`)
    - Purpose: Service delivery and business operations
    - Contains: Automation, onboarding, support, feedback systems, analytics
    - Receives: Customer data from Strategy and Course Backend

## Module System

### Module Types

Each module can be one of seven types:

#### 1. Text Module (`type: "text"`)
- **Purpose**: Free-form text content with rich formatting and multiple blocks
- **Features**:
  - **Text Cards Display**: Content displayed as individual cards in main domain view
  - **Editable Titles**: Each text block can have an optional title
  - **Full-Screen HTML Text Preview/Edit Modal**: Click any text card to open immersive editing experience
  - **Rich Text Formatting**: Supports bold, italic, lists, links, and other HTML formatting
  - **Multiple Text Blocks**: Add unlimited text blocks within a single module
  - **Individual Block Management**: Delete specific text blocks with overlay delete buttons
  - **Auto-save**: Changes saved automatically when closing modal or clicking away
  - **Preview Formatting**: Cards show formatted preview with line breaks and basic styling
- **Data Storage**: `textBlocks` array of objects with `title` and `content` properties
- **Migration**: Automatic migration from legacy `content` string to new object format
- **Use Cases**: Structured notes, multi-part content, formatted documentation, strategy outlines

#### 2. Table Module (`type: "table"`)
- **Purpose**: Structured tabular data
- **Features**:
  - Editable cells (except header row)
  - Add rows dynamically
  - Header row (row 0) is not editable
  - Auto-saves individual cell changes
  - **Table Enhancements**:
    - **Resizable Columns**: Drag column borders to adjust width
    - **Aspect Ratio Scaling**: Tables maintain proportions when resized
    - **Cell Selection with Delete**: Click cells to select entire rows, delete button appears for selected rows
- **Data Storage**: `tableData` field (2D array)
- **Structure**: `[['Header1', 'Header2'], ['Cell1', 'Cell2']]`
- **Use Cases**: Course modules tracking, pricing tables, content calendars

#### 3. Links Module (`type: "links"`)
- **Purpose**: Collection of external links
- **Features**:
  - Add links with title and URL
  - Links open in new tab
  - Individual link deletion
  - Input validation for URL format
- **Data Storage**: `links` field (array of objects)
- **Structure**: `[{title: "Link Title", url: "https://..."}]`
- **Use Cases**: Resource lists, tool references, documentation links

#### 4. Images Module (`type: "images"`)
- **Purpose**: Image gallery/collection
- **Features**:
  - Upload images from local file system or external URLs
  - Images stored as base64 data URLs or external links
  - Grid layout display (responsive)
  - Individual image deletion with overlay delete buttons
  - **Fixed Image Fitting**: Vertical images now fit properly within containers without distortion
  - Image preview (150px height, auto-width)
  - Single-line upload controls (Upload Local + URL input + Add URL button)
- **Data Storage**: `images` field (array of strings - URLs or base64)
- **Accepted Formats**: All browser-supported image formats (jpg, png, gif, webp, etc.)
- **Use Cases**: Visual references, mockups, screenshots, brand assets

#### 5. Audio Module (`type: "audio"`)
- **Purpose**: Audio file collection
- **Features**:
  - Upload audio files from local file system or external URLs
  - Files stored as base64 data URLs or external links
  - Built-in HTML5 audio player for each file
  - Displays filename
  - Individual audio deletion
  - Single-line upload controls (Upload Local + URL input + Add URL button)
- **Data Storage**: `audioFiles` field (array of objects)
- **Structure**: `[{name: "filename.mp3", data: "base64..."}]`
- **Accepted Formats**: All browser-supported audio formats (mp3, wav, ogg, m4a, etc.)
- **Use Cases**: Voice notes, audio instructions, course samples, testimonials

#### 6. Video Module (`type: "video"`)
- **Purpose**: Video file collection
- **Features**:
  - Upload video files from local file system or external URLs
  - Files stored as base64 data URLs or external links
  - Built-in HTML5 video player for each file
  - Individual video deletion
  - Single-line upload controls (Upload Local + URL input + Add URL button)
- **Data Storage**: `videos` field (array of strings)
- **Accepted Formats**: All browser-supported video formats (mp4, webm, ogg, etc.)
- **Use Cases**: Video tutorials, course content, demonstrations, testimonials

#### 7. Documents Module (`type: "documents"`)
- **Purpose**: External document link collection
- **Features**:
  - Add links to Google Docs, PDFs, or any external documents
  - Custom document titles
  - Links open in new tab
  - Individual document deletion
  - Title and URL input fields
- **Data Storage**: `documents` field (array of objects)
- **Structure**: `[{title: "Document Name", url: "https://..."}]`
- **Use Cases**: Resource libraries, documentation, external references, Google Docs integration

### Module Actions

#### Creating a Module
1. Click "+ Add Module" button at bottom of canvas
2. New module created with:
   - Unique ID: `{canvasId}-{timestamp}`
   - Default title: "New Module"
   - Default type: "text"
   - Empty content
   - No relations

#### Changing Module Type
1. Click type button in module header (📝 Text, 📊 Table, 🔗 Links, 🖼️ Images, 🎵 Audio, 🎥 Video, 📄 Documents)
2. Module converts to new type
3. Previous type data is preserved but hidden
4. New type initializes with default structure if needed
5. Changes saved automatically
6. Element counts update automatically on all type buttons

#### Element Counting Features
- **Content Type Buttons**: Each type button shows count of elements when > 0 (e.g., "🖼️ Images (2)")
- **Module Total**: Right side of type selector shows "Total Elements: X" for entire module
- **Clear Storage Button**: Shows total elements across all modules (e.g., "🗑️ Clear Storage (15)")
- **Dynamic Updates**: Counts update in real-time as content is added or removed

#### Moving Modules Between Domains (Drag and Drop)
1. Click and hold the module header (title area)
2. Drag the module to the desired domain in the sidebar
3. Release to drop the module into the new domain
4. Module appears in the new domain with all content preserved
5. Original module is removed from the source domain
6. All relations and connections are maintained
7. Changes saved automatically

#### Deleting a Module
1. Click "Delete" button in module header
2. Module removed from canvas
3. All module data deleted
4. Changes saved automatically
5. No confirmation dialog (immediate deletion)

### Module Relations

Relations connect modules across domains to show logical dependencies and data flow.

#### Relation Structure
- Stored in `relations` array within each module
- Contains IDs of related modules
- Format: `["domain-module-id", "other-domain-module-id"]`

#### Example Relations (Default Data)
- `strategy-1` (Target Audience) relates to:
  - `course-backend-customer`
  - `acquisition-customer`
  - `course-frontend-customer`
  - `operations-customer`

#### Visual Display
- Relations shown as tags below module content
- Format: `🔗 module-id`
- Blue color (#00d4ff)
- Rounded pill shape

#### Current Implementation
- Relations are displayed but not editable in UI
- Relations must be added/edited in data structure directly
- Future enhancement: Interactive relation editor

## Navigation System

### Sidebar Navigation
- Fixed left sidebar (250px width)
- Shows all 6 domains
- Active domain highlighted with:
  - Left border (blue)
  - Different background color
  - Text color change

### Domain Navigation Methods
1. **Sidebar Click**: Click any domain name in sidebar
2. **Overview Map Click**: Click domain card in overview domain
3. **Programmatic**: `navigateToCanvas(domainId)` function

### Navigation Behavior
- Smooth domain switching (no page reload)
- Active domain rendered in main content area
- Sidebar updates to show active state
- Previous domain state preserved in memory

## User Interface

### Main Domain Layout
```
┌─────────────┬──────────────────────────────┐
│             │                              │
│   Sidebar   │      Domain Container        │
│             │                              │
│  - Logo     │   ┌────────────────────┐    │
│  - Nav 1    │   │  Module Cards      │    │
│  - Nav 2    │   │  (Strategy, etc.)  │    │
│  - Nav 3    │   │                    │    │
│  - Nav 4    │   │  (Scrollable)      │    │
│  - Nav 5    │   │                    │    │
│  - Nav 6    │   └────────────────────┘    │
│             │                              │
│ Export/     │                              │
│ Import      │                              │
└─────────────┴──────────────────────────────┘
```

### Module View Layout
```
┌─────────────┬──────────────────────────────┐
│             │                              │
│   Header    │      Viewport                │
│             │                              │
│  - Logo     │   ┌────────────────────┐    │
│  - Back     │   │                    │    │
│  - Module   │   │  Draggable Elements│    │
│  - Selector │   │  + Connection Lines│    │
│             │   │                    │    │
│             │   │  (Interactive)     │    │
│             │   └────────────────────┘    │
│             │                              │
│ Controls    │                              │
└─────────────┴──────────────────────────────┘
```

### Color Scheme (Dark Theme)
- **Background**: #0a0a0a (very dark gray)
- **Surface**: #1a1a1a (dark gray)
- **Surface Elevated**: #252525 (medium dark gray)
- **Border**: #333 (gray)
- **Text Primary**: #e0e0e0 (light gray)
- **Text Secondary**: #999 (medium gray)
- **Accent**: #00d4ff (cyan blue)
- **Hover States**: #2a2a2a, #444

### Typography
- **Font Family**: System fonts (-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif)
- **Domain Title**: 32px, bold, cyan
- **Module Title**: 20px, 600 weight, white
- **Body Text**: 14px, normal, light gray
- **Line Height**: 1.6 for readability

### Responsive Behavior
- Minimum viewport: 800px recommended
- Sidebar: Fixed width, scrollable if content overflows
- Canvas area: Flexible, scrollable vertically and horizontally
- Image grid: Auto-fills columns (minimum 200px per column)

## Overview Canvas Details

### Canvas Map Grid
- **Layout**: 3-column grid
- **Gap**: 24px between cards
- **Card Design**:
  - Gradient background (dark to medium dark)
  - 2px border (gray, changes to cyan on hover)
  - Rounded corners (12px)
  - Padding: 24px
  - Hover effect: Lifts up 4px, adds cyan shadow

### Domain Cards Content
Each card shows:
1. **Icon & Title**: Emoji + domain name (cyan color)
2. **Description**: Brief summary of domain purpose (gray text)
3. **Click Action**: Navigates to that domain

### Connections Section
- Appears below domain map
- Shows 5 key relationship flows
- Each connection item displays:
  - Source module/domain
  - Arrow (→) in cyan
  - Destination module/domain
- Background: Dark gray panel with border

## Default Data Content

### Strategy Canvas Default Modules
1. **Target Audience**
   - Type: Text
   - Content: Niche, demographics, pain points
   - Relations: 4 connections to other canvases

2. **Pricing Model**
   - Type: Text
   - Content: Three pricing tiers

3. **Marketing Strategy**
   - Type: Text
   - Content: Marketing channels and tactics

### Course Backend Default Modules
1. **Course Structure for Target Audience**
   - Type: Text
   - Content: 5-module outline
   - Relations: Links to Strategy canvas

2. **Content Materials**
   - Type: Table
   - Columns: Module, Content Type, Duration, Status
   - Rows: 3 sample course modules

### Acquisition Canvas Default Modules
1. **Lead Generation for Target Audience**
   - Type: Text
   - Content: Outreach strategy, lead magnets, sequences
   - Relations: Links to Strategy and Course Backend

2. **Useful Resources**
   - Type: Links
   - Content: 3 tool links (LinkedIn Sales Navigator, ConvertKit, Calendly)

### Course Frontend Default Modules
1. **Landing Page for Target Audience**
   - Type: Text
   - Content: Headline, benefits, testimonials, CTA
   - Relations: Links to Strategy and Acquisition

2. **Platform Setup**
   - Type: Text
   - Content: List of platforms and tools

### Operations Canvas Default Modules
1. **Onboarding for Target Audience**
   - Type: Text
   - Content: Welcome sequence, orientation, action plan
   - Relations: Links to Strategy and Course Backend

2. **Support System**
   - Type: Text
   - Content: Support channels and response times

3. **Analytics Tracking**
   - Type: Text
   - Content: Key metrics to track

## Recent Bug Fixes and Improvements

### Issue 1: Static Empty Elements
**Problem:** Every module showed 24 total elements even when empty. Each module had 1 empty text block and 1 empty table by default.

**Root Cause:** In `all-in-organizer-const.js`, `defaultData` modules had no properties, so `getElementCount()` created defaults:
- `textBlocks || [module.content || '']` = 1 text block
- `tables || [module.tableData || [['', '']]]` = 1 table

**Solution:** Added empty arrays to all modules in `defaultData`:
```javascript
{
    id: 'strategy-1',
    title: 'Target Audience',
    type: 'text',
    textBlocks: [],
    tables: []
}
```

---

### Issue 2: Data Loss on Page Refresh
**Problem:** All uploaded images/content disappeared after refreshing the page.

**Root Cause:** In `all-in-organizer-storage.js`, the `loadFromStorage()` function had diagnostic code that was **deleting all content** during load:
```javascript
// REMOVE STATIC CONTENT - Clear all content fields
delete module.content;
if (module.textBlocks) module.textBlocks = [];
// ... clearing everything
```

**Solution:** Removed the diagnostic/cleanup code from `loadFromStorage()`, keeping only the load logic.

---

### Issue 3: Module View Not Showing Elements
**Problem:** Elements were parsed correctly but not visible in the canvas view.

**Root Cause:** Filter mismatch in `updateFilters()`:
- Element types were singular: `image`, `link`, `document`
- Filter keys were plural: `images`, `links`, `documents`
- This caused all elements to get `filtered` class (display: none)

**Solution:** Fixed filter key mapping in `updateFilters()`:
```javascript
activeFilters.image = document.getElementById('filter-images').checked;
activeFilters.link = document.getElementById('filter-links').checked;
activeFilters.document = document.getElementById('filter-documents').checked;
```

---

### IndexedDB Storage Clarification
**Storage Location:** Data stored in browser (not files on disk)
- **Limits:** ~50MB-2GB depending on browser
- **Location:** Browser DevTools > Application > IndexedDB
- **Volatile:** Can be cleared by user
- **Solution:** Use Export/Import buttons for backups

## Technical Implementation Details

### Auto-save Mechanism
- **Trigger Events**:
  - Text: `onblur` event (when user clicks away)
  - Table cells: `onblur` event per cell
  - Links: Immediately on add/delete
  - Images: Immediately after upload/delete
  - Audio: Immediately after upload/delete
  - Module type change: Immediately
  - Module add/delete: Immediately

- **Save Function**: `saveData(canvasData)`
  - Serializes entire data structure to JSON
  - Stores in localStorage under key `businessCanvasData`
  - No debouncing (saves immediately)

### File Upload Process

#### Images
1. User clicks "📷 Add Image" label
2. File input opens (hidden input element)
3. User selects image file
4. `addImage()` function triggered
5. FileReader reads file as Data URL (base64)
6. Base64 string added to module's `images` array
7. Data saved to localStorage
8. Canvas re-rendered to show new image

#### Audio
1. User clicks "🎵 Add Audio" label
2. File input opens (hidden input element)
3. User selects audio file
4. `addAudio()` function triggered
5. FileReader reads file as Data URL (base64)
6. Object with `{name, data}` added to `audioFiles` array
7. Data saved to localStorage
8. Canvas re-rendered to show new audio player

### IndexedDB Limitations
- **Size Limit**: Typically 50MB-1GB per domain (browser-dependent, much larger than localStorage)
- **Base64 Overhead**: Files increase by ~33% when encoded
- **Practical Limits**:
  - ~20-50MB total for all images and audio combined
  - Large files may cause performance issues
  - Browser may throw quota exceeded errors
- **Migration**: Automatic migration from localStorage to IndexedDB on first load

### Performance Considerations
- **Re-rendering**: Full canvas re-render on most changes
- **No Virtual DOM**: Direct DOM manipulation
- **Base64 Storage**: Can be memory-intensive
- **No Lazy Loading**: All data loaded on page load

## Function Reference

### Core Functions

#### `loadData()`
- **Purpose**: Load canvas data from localStorage
- **Returns**: Parsed JSON object or default data if none exists
- **Called**: On page load

#### `saveData(data)`
- **Purpose**: Save canvas data to localStorage
- **Parameters**: `data` - complete canvas data object
- **Returns**: None
- **Called**: After any data modification

#### `navigateToCanvas(canvasId)`
- **Purpose**: Switch to different canvas
- **Parameters**: `canvasId` - ID of canvas to navigate to
- **Returns**: None
- **Side Effects**: Updates sidebar, re-renders canvas

#### `renderCurrentCanvas()`
- **Purpose**: Render active canvas content
- **Returns**: None
- **Side Effects**: Updates DOM with canvas HTML

#### `renderCanvas(canvasId)`
- **Purpose**: Generate HTML for specific canvas
- **Parameters**: `canvasId` - ID of canvas to render
- **Returns**: HTML string
- **Special Case**: Returns `renderOverview()` if canvasId is "overview"

#### `renderOverview()`
- **Purpose**: Generate HTML for overview canvas
- **Returns**: HTML string with canvas map and connections

#### `renderModule(canvasId, module)`
- **Purpose**: Generate HTML for single module
- **Parameters**: 
  - `canvasId` - Parent canvas ID
  - `module` - Module object
- **Returns**: HTML string

#### `renderModuleContent(canvasId, module)`
- **Purpose**: Generate type-specific content HTML
- **Parameters**: 
  - `canvasId` - Parent canvas ID
  - `module` - Module object
- **Returns**: HTML string based on module type

### Module Type Renderers

#### `renderTextContent(canvasId, module)`
- **Returns**: Contenteditable div HTML with multiple text blocks support

#### `renderTable(canvasId, module)`
- **Returns**: Table HTML with editable cells + Add Row/Column buttons + selection framework

#### `renderLinks(canvasId, module)`
- **Returns**: Link list + input form HTML with overlay delete buttons

#### `renderImages(canvasId, module)`
- **Returns**: Image grid + dual upload controls (local + URL) with overlay delete buttons

#### `renderAudio(canvasId, module)`
- **Returns**: Audio list + dual upload controls (local + URL) with overlay delete buttons

#### `renderVideo(canvasId, module)`
- **Returns**: Video grid + dual upload controls (local + URL) with overlay delete buttons

#### `renderDocuments(canvasId, module)`
- **Returns**: Document list + input form HTML with overlay delete buttons

### Content Management Functions

#### `saveTextContent(element)`
- **Purpose**: Save text module content
- **Parameters**: `element` - DOM element that was edited

#### `saveTableCell(element, rowIdx, cellIdx)`
- **Purpose**: Save single table cell content
- **Parameters**: 
  - `element` - DOM element that was edited
  - `rowIdx` - Row index in table
  - `cellIdx` - Cell index in row

#### `addTableRow(canvasId, moduleId)`
- **Purpose**: Add new row to table
- **Parameters**: Canvas and module IDs

#### `addLink(canvasId, moduleId)`
- **Purpose**: Add new link to links module
- **Parameters**: Canvas and module IDs
- **Reads From**: Input elements with IDs `link-title-{moduleId}` and `link-url-{moduleId}`

#### `deleteLink(canvasId, moduleId, idx)`
- **Purpose**: Remove link from links module
- **Parameters**: Canvas ID, module ID, link index

#### `addImage(canvasId, moduleId, input)`
- **Purpose**: Upload and add image
- **Parameters**: Canvas ID, module ID, file input element
- **Async**: Uses FileReader (callback-based)

#### `deleteImage(canvasId, moduleId, idx)`
- **Purpose**: Remove image from images module
- **Parameters**: Canvas ID, module ID, image index

#### `addAudio(canvasId, moduleId, input)`
- **Purpose**: Upload and add audio file
- **Parameters**: Canvas ID, module ID, file input element
- **Async**: Uses FileReader (callback-based)

#### `deleteAudio(canvasId, moduleId, idx)`
- **Purpose**: Remove audio file from audio module
- **Parameters**: Canvas ID, module ID, audio index

#### `renderVideo(canvasId, module)`
- **Purpose**: Generate HTML for video module
- **Parameters**: Canvas ID, module object
- **Returns**: Video grid + dual upload controls HTML

#### `renderDocuments(canvasId, module)`
- **Purpose**: Generate HTML for documents module
- **Parameters**: Canvas ID, module object
- **Returns**: Document list + input form HTML

#### `selectTable(tableElement, canvasId, moduleId, tableIndex)`
- **Purpose**: Handle table selection with visual feedback
- **Parameters**: Table DOM element, canvas ID, module ID, table index
- **Side Effects**: Updates selection state and delete button visibility

#### `addVideo(canvasId, moduleId, input)`
- **Purpose**: Upload and add video file
- **Parameters**: Canvas ID, module ID, file input element

#### `addVideoFromUrl(canvasId, moduleId)`
- **Purpose**: Add video from external URL
- **Parameters**: Canvas ID, module ID

#### `deleteVideo(canvasId, moduleId, idx)`
- **Purpose**: Remove video from video module
- **Parameters**: Canvas ID, module ID, video index

#### `addDocument(canvasId, moduleId)`
- **Purpose**: Add document link to documents module
- **Parameters**: Canvas ID, module ID

#### `deleteDocument(canvasId, moduleId, idx)`
- **Purpose**: Remove document from documents module
- **Parameters**: Canvas ID, module ID, document index

#### `addImageFromUrl(canvasId, moduleId)`
- **Purpose**: Add image from external URL
- **Parameters**: Canvas ID, module ID

#### `addAudioFromUrl(canvasId, moduleId)`
- **Purpose**: Add audio from external URL
- **Parameters**: Canvas ID, module ID

#### `changeModuleType(canvasId, moduleId, newType)`
- **Purpose**: Convert module to different type
- **Parameters**: Canvas ID, module ID, new type string
- **Side Effects**: Initializes default data for new type if needed

#### `addModule(canvasId)`
- **Purpose**: Create new module in canvas
- **Parameters**: Canvas ID
- **Creates**: Module with unique timestamp-based ID

#### `deleteModule(canvasId, moduleId)`
- **Purpose**: Remove module from canvas
- **Parameters**: Canvas ID, module ID

## User Workflows

### Main Canvas Workflows (Module Management & Organization)

#### Workflow 1: Adding Text Content (Main Domain)
1. Navigate to desired domain via sidebar (Strategy, Course Backend, etc.)
2. Click existing module's text area (or click "+ Add Module" to create new)
3. Type/edit content directly in the contenteditable area
4. Click outside the text area (blur event triggers auto-save)
5. Content automatically saved to IndexedDB
6. For detailed arrangement: Click "🎨 Open Module View" to access Module View

#### Workflow 1b: Arranging Content (Module View)
1. From Main Domain, click "🎨 Open Module View" on any module
2. Module View opens in same tab with content broken into draggable elements
3. Drag elements to preferred positions on the view
4. Add tags to elements for automatic connection lines between related content
5. Click "💾 Save Positions" to persist layout across sessions
6. Click "🎨 Domain View" to return to Main Domain

### Workflow 2: Creating a Table
1. Add new module or select existing module
2. Click "📊 Table" button in module header
3. Module converts to table with default 2 columns, 2 rows
4. Click header cells to edit column names (headers are editable)
5. Click data cells to edit content
6. Click "Add Row" or "Add Column" buttons to expand table
7. **Table Enhancements**:
   - Drag column borders to resize columns
   - Tables maintain aspect ratio when scaled
   - Click any cell to select the entire row (blue highlight)
   - Selected rows show delete button (🗑️) for easy removal
8. Each cell saves automatically on blur

### Workflow 3: Building a Link Library
1. Add new module or select existing module
2. Click "🔗 Links" button in module header
3. Enter link title in first input field
4. Enter URL in second input field (must include https://)
5. Click "Add" button
6. Link appears in list below
7. Click any link to open in new tab
8. Click 🗑️ delete button (top-right of each link) to remove

### Workflow 4: Adding Images
1. Add new module or select existing module
2. Click "🖼️ Images" button in module header
3. Use the single-line controls:
   - Click "📷 Upload Local..." to select image file from computer, OR
   - Enter URL in "External image URL..." field and click "Add URL..."
4. Image uploads and appears in grid
5. Repeat to add more images
6. Click 🗑️ delete button (top-right of each image) to remove
7. Images stored as base64 or external URL in localStorage

### Workflow 5: Uploading Audio Files
1. Add new module or select existing module
2. Click "🎵 Audio" button in module header
3. Use the single-line controls:
   - Click "🎵 Upload Local..." to select file from computer, OR
   - Enter URL in "External audio URL..." field and click "Add URL..."
4. Audio file uploads with player controls
5. Use player to play/pause/seek audio
6. Click 🗑️ delete button (top-right of each audio item) to remove
7. Audio stored as base64 or external URL in localStorage

### Workflow 6: Adding Video Content
1. Add new module or select existing module
2. Click "🎥 Video" button in module header
3. Use the single-line controls:
   - Click "🎥 Upload Local..." to select video file from computer, OR
   - Enter URL in "External video URL..." field and click "Add URL..."
4. Video appears with HTML5 player controls
5. Click 🗑️ delete button (top-right of each video) to remove
6. Videos stored as base64 or external URL in localStorage

### Workflow 7: Managing Documents
1. Add new module or select existing module
2. Click "📄 Documents" button in module header
3. Enter document title in first field
4. Enter document URL (Google Docs, PDF, etc.) in second field
5. Click "Add Document" button
6. Document link appears in list with custom title
7. Click link to open document in new tab
8. Click 🗑️ delete button (top-right of each document) to remove

### Workflow 6: Understanding Relations
1. Navigate to Overview domain
2. Review "Key Relationships" section
3. See how Target Audience flows to other domains
4. Navigate to specific domain (e.g., Strategy)
5. Find module with relation tags (🔗 tags below content)
6. Tags show which other modules this connects to
7. Use this to understand business logic flow

## Business Logic Flow

### The Consulting Business Model

The system is designed around a complete consulting business workflow:

#### Stage 1: Strategy (Domain 1)
- Define target audience (who you serve)
- Set pricing structure
- Plan marketing approach
- Research niche

#### Stage 2: Course Backend (Domain 2)
- Design course structure for target audience
- Create content materials
- Organize learning stages
- Prepare resources

#### Stage 3: Customer Acquisition (Domain 3)
- Build lead generation systems
- Create content calendar
- Design acquisition funnel
- Plan campaigns

#### Stage 4: Course Frontend (Domain 4)
- Build landing pages
- Set up platform
- Configure user interface
- Create admin systems

#### Stage 5: Operations (Domain 5)
- Design onboarding process
- Set up support systems
- Implement automation
- Track analytics

### Key Relationship Flows

1. **Target Audience → All Domains**
    - Strategy defines audience
    - Course Backend tailors content to audience
    - Acquisition targets specific audience
    - Frontend designed for audience preferences
    - Operations customized to audience needs

2. **Course Content → Acquisition**
    - What you teach influences how you market
    - Content determines lead magnets
    - Module structure informs campaign messaging

3. **Acquisition → Frontend**
    - Campaign drives traffic to landing pages
    - Lead magnets connect to course offerings
    - Marketing message matches frontend copy

4. **Frontend → Operations**
    - Enrollment triggers onboarding
    - Platform choice affects delivery
    - User interface determines support needs

## Customization Guide

### Adding New Domain
1. Add new nav item in sidebar HTML
2. Add new domain entry in `defaultData` object
3. Update `renderCanvas()` to handle new domain ID
4. Add domain card to overview map
5. Add relevant connections to connections section

### Modifying Default Data
1. Locate `defaultData` constant in JavaScript
2. Edit canvas titles, module titles, content
3. Add/remove modules from modules arrays
4. Update relations arrays to reflect new connections
5. Refresh page to see changes (or clear localStorage)

### Styling Changes
All styles are in `<style>` block in HTML head:
- Colors defined as hex values throughout
- Modify CSS variables to create themes
- Update `.module` styles to change card appearance
- Modify `.canvas-title` for different heading styles

### Adding New Module Type
1. Define new type string (e.g., "video")
2. Add button to `.content-type-selector`
3. Create `renderVideo()` function
4. Update `renderModuleContent()` switch statement
5. Add data initialization in `changeModuleType()`
6. Create save/delete functions for new type
7. Update storage schema documentation

## Troubleshooting

### Issue: Content Not Saving
- **Check**: Are you clicking outside the editable area?
- **Check**: Is localStorage available in your browser?
- **Check**: Browser console for errors
- **Solution**: Try different browser, check privacy settings

### Issue: Images Not Uploading
- **Check**: File size (must be under localStorage limit)
- **Check**: File format (must be browser-supported image)
- **Check**: Browser console for FileReader errors
- **Solution**: Use smaller images, try different format

### Issue: Audio Not Playing
- **Check**: Audio format support in your browser
- **Check**: File uploaded successfully (check audioFiles array)
- **Check**: Browser audio permissions
- **Solution**: Convert to MP3 format, try different browser

### Issue: Page Blank After Refresh
- **Check**: localStorage data corruption
- **Check**: Browser console for JSON parse errors
- **Solution**: Clear localStorage, reload page (will reset to defaults)

### Issue: localStorage Quota Exceeded
- **Symptom**: Error when adding images/audio
- **Cause**: Too much data stored (5-10MB limit)
- **Solution**: Delete unused images/audio, use external hosting for large files

### Clearing All Data
Execute in browser console:
```javascript
localStorage.removeItem('businessCanvasData');
location.reload();
```

## Future Enhancements (Planned)

### Cloud Storage Integration
- Google Drive API for file storage
- Google Sheets for tabular data
- Google Docs for text content
- Sync between local and cloud
- Multi-user collaboration

### Relation Editor
- Visual connection builder
- Drag-and-drop relation creation
- Relation visualization on canvas
- Bi-directional relation links

### Export/Import
- ✅ Export all canvas data to JSON file
- ✅ Import canvas data from JSON file
- Export individual modules (planned)
- PDF export for presentations (planned)

### Additional Features
- Module templates
- Duplicate module function
- Module reordering (drag-and-drop)
- Search across all canvases
- Module history/versioning
- Real-time collaboration
- Comments on modules
- Task assignment
- Due dates and reminders

## Browser Compatibility

### Tested Browsers
- Chrome 90+ (Recommended)
- Firefox 88+
- Safari 14+
- Edge 90+

### Required Features
- localStorage API
- FileReader API
- HTML5 audio element
- Contenteditable attribute
- CSS Grid and Flexbox
- ES6 JavaScript features

### Known Issues
- Safari: FileReader may be slower for large files
- Firefox: Contenteditable may behave slightly differently
- Mobile browsers: Limited testing, may have issues

## Performance Specifications

### Load Time
- Initial page load: < 1 second (with empty data)
- With 50 modules: < 2 seconds
- With images (5MB total): 3-5 seconds

### Storage
- Empty system: ~5KB
- Text-only (100 modules): ~50KB
- With images (10 images × 500KB): ~6.5MB
- Maximum recommended: 8MB total

### Rendering
- Canvas switch: Instant (< 100ms)
- Module add: Instant
- Module delete: Instant
- Full re-render: < 500ms (100 modules)

## Security Considerations

### Data Privacy
- All data stored locally in browser
- No server-side storage
- No data transmission to external servers
- Data persists until browser cache cleared
- Each browser profile has separate data

### Limitations
- No encryption of localStorage data
- Accessible via browser developer tools
- No access control or authentication
- Anyone with physical access to computer can view data

### Best Practices
- Don't store sensitive passwords or credentials
- Clear data when using shared computers
- Regular backups (export functionality planned)
- Use private/incognito mode for temporary work

## Support and Maintenance

### How to Report Issues
- Document the issue clearly
- Note browser and version
- Provide steps to reproduce
- Check browser console for errors
- Include screenshot if applicable

### Self-Service Help
1. Clear browser cache and reload
2. Try in different browser
3. Check browser console for errors
4. Clear localStorage and start fresh
5. Review this documentation

### Known Limitations
- No undo/redo functionality
- No collaborative editing
- No version history
- No mobile optimization
- No offline-to-online sync
- No conflict resolution
- No data validation
- No form validation

## Glossary

- **Domain**: A workspace representing one aspect of the business
- **Module**: A content block within a domain
- **Element**: Individual content pieces (text blocks, images, links, etc.) within modules
- **Category**: Content types that group elements (text, images, links, etc.)
- **Relation**: A logical connection between modules
- **IndexedDB**: Browser storage API for persistent data (upgraded from localStorage)
- **Base64**: Encoding format for storing binary files as text
- **Contenteditable**: HTML attribute allowing inline text editing
- **Auto-save**: Automatic data persistence without user action
- **Blur Event**: Triggered when element loses focus (user clicks away)

## Version History

### Version 1.1.6 (Current)
- ✅ **Text Cards with Editable Titles**: Text content displayed as cards with individual titles in cyan color
- ✅ **Full-Screen HTML Text Preview/Edit Modal**: Immersive editing experience with module name editing capability
- ✅ **Enhanced Text Block Management**: Add/delete individual text blocks with overlay buttons
- ✅ **Updated Data Structure**: Text blocks now stored as objects with title and content properties
- ✅ **Automatic Migration**: Seamless migration from legacy string format to new object format
- ✅ **Drag and Drop Module Movement**: Modules can now be dragged between domains with all content preserved
- ✅ **Version Bump**: Updated to version 1.1.6

**Note:** This drag and drop functionality adds incredible flexibility to the system for reorganizing business content. Users can now seamlessly move modules between domains as their business evolves, ensuring content stays organized and accessible regardless of changing business structures.

### Version 1.1.4
- Text cards display in main modules (similar to images)
- Full-screen HTML text preview/edit modal
- Fixed image fitting for vertical images
- Rich text formatting preservation
- Table enhancements (resizable columns, aspect ratio scaling, cell selection with delete buttons)
- URL structure fixes and navigation improvements
- File rename support (all-in-organizer.html to index.html)
- Updated terminology (canvas → domain)
- Version bump to 1.1.4

### Version 1.0 (Initial Release)
- 6 canvases (including overview)
- 5 module types (text, table, links, images, audio)
- Local storage implementation
- Auto-save functionality
- Default business consulting data
- Dark theme UI

### Version 1.1.6 (Current)
- ✅ **Text Cards with Editable Titles**: Text content displayed as cards with individual titles in cyan color
- ✅ **Full-Screen HTML Text Preview/Edit Modal**: Immersive editing experience with module name editing capability
- ✅ **Enhanced Text Block Management**: Add/delete individual text blocks with overlay buttons
- ✅ **Updated Data Structure**: Text blocks now stored as objects with title and content properties
- ✅ **Automatic Migration**: Seamless migration from legacy string format to new object format
- ✅ **Drag and Drop Module Movement**: Modules can now be dragged between domains with all content preserved
- ✅ **Version Bump**: Updated to version 1.1.6

### Version 1.1.4
- ✅ **Text Cards Display**: Text content now displays as individual cards in main domain modules
- ✅ **Full-Screen HTML Text Preview/Edit Modal**: Click text cards to open immersive editing experience
- ✅ **Rich Text Formatting Preservation**: Maintains bold, italic, lists, and links in text content
- ✅ **Fixed Image Fitting**: Vertical images now display properly without distortion
- ✅ **Table Enhancements**:
  - Resizable columns with drag handles
  - Aspect ratio scaling for consistent proportions
  - Cell selection with delete buttons for entire rows
- ✅ **File Rename Support**: Renamed main file from `all-in-organizer.html` to `index.html`
- ✅ **Terminology Update**: Changed "canvas" terminology to "domain" throughout the system
- ✅ **URL Structure Fixes**: Fixed inconsistent URL handling for domain parameters
- ✅ **Navigation Improvements**: Module view now opens in same tab instead of new tab
- ✅ **Browser Back/Forward Support**: Added popstate event listener for proper browser navigation
- ✅ **Back Navigation**: Back button now returns to specific domain instead of overview
- ✅ **URL Simplification**: Module view URL simplified from moduleId=strategy:strategy-1 to canvas=strategy&module=strategy-1
- ✅ **Storage System Upgrade**: Migrated from localStorage to IndexedDB for better performance and larger capacity
- ✅ **Automatic Migration**: Seamless migration from localStorage to IndexedDB on first load
- ✅ **Module View Integration**: Fixed storage system mismatch between main domain and module view
- ✅ **Data Source Cleanup**: Removed static content from defaultData, ensuring single source of truth (IndexedDB only)
- ✅ **Empty Element Filtering**: Prevented empty text blocks and tables from appearing as domain elements
- ✅ **Enhanced Parsing Logic**: Improved content parsing to handle all media types and arrays properly
- ✅ Added Video module type with local upload and URL support
- ✅ Added Documents module type for Google Docs and external links
- ✅ Unified resource storage (URLs + base64 for all media types)
- ✅ Single-line upload controls for all media types
- ✅ Overlay delete buttons for all content elements
- ✅ Table selection framework with visual feedback
- ✅ Export/import functionality for data backup
- ✅ Improved navigation (back button returns to correct domain)
- ✅ Stable element positioning in module view
- ✅ Fixed renderVideo and renderDocuments function errors
- ✅ Added IndexedDB quota exceeded error handling with automatic cleanup
- ✅ Added modern briefcase favicon with project branding colors
- ✅ Added element counting system:
  - Content type buttons show element counts (e.g., "Images (2)")
  - Module total elements display ("Total Elements: X")
  - Clear Storage button shows total across all modules
  - Dynamic real-time updates when content changes

### Planned Version 2.0
- Cloud storage integration
- Relation editor
- Mobile responsiveness
- Enhanced table features (sorting, filtering)
- Module templates and duplication

## License and Usage

This documentation describes the Business Canvas System as implemented. The system is a single HTML file with no external dependencies and can be freely used, modified, and distributed.

---

**End of Documentation**

Last Updated: 2025-11-04 (Version 1.1.6 - Drag and drop module movement feature)