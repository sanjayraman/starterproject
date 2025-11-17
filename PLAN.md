# Call Insights Web App - Project Plan

## Overview
A simple, single-page web app that lets you paste call transcripts from Notion's meeting recorder and see basic insights about your calls.

## Core Features

### 1. Add Transcript
- Large textarea for pasting transcripts
- Date selector (defaults to today)
- Save button

### 2. Basic Insights
For each saved call, show:
- Date
- Word count
- Call duration (if timestamps detected, otherwise estimated)
- Action items (simple detection: lines with "action", "todo", "follow up")

### 3. Call History
- Simple list of all saved calls (newest first)
- Click to view full transcript
- Delete option
- Total calls count

## User Interface Design

### Design System (Notion-Inspired)

**Colors:**
- Background: White (#FFFFFF)
- Text: Dark gray (#37352F)
- Secondary text: Gray (#787774)
- Accent: Blue (#2383E2)
- Borders: Light gray (#E9E9E7)

**Layout:**
- Single page with two sections:
  1. **Add Call Section** (top)
     - Date input
     - Large textarea for transcript
     - Save button
  2. **Call History Section** (below)
     - Simple list of saved calls
     - Each call shows: Date, Word count, Duration, Action items count
     - Click to expand and see full transcript

**Styling:**
- Clean, minimal design
- System fonts
- Card-based call items with subtle borders
- Generous spacing

## Technical Architecture

### File Structure
```
starterproject/
├── index.html    # Single HTML file with everything
├── style.css     # Styles
└── script.js     # All JavaScript logic
```

### Technologies
- HTML, CSS, JavaScript (vanilla)
- localStorage for saving data

### Key Functions

**Script.js will contain:**
- Save call function (saves to localStorage)
- Load calls function (reads from localStorage)
- Simple analysis function:
  - Count words
  - Extract duration (look for timestamps or estimate)
  - Find action items (look for keywords)
- Delete call function
- Display calls function

## Data Model

### Call Object Structure
```javascript
{
  id: Date.now(),           // Simple timestamp ID
  date: "2024-01-15",       // Date string
  transcript: "...",        // Full transcript text
  wordCount: 1234,          // Number of words
  duration: 1800,           // Duration in seconds (or null if not found)
  actionItems: 2            // Number of action items found
}
```

### Storage
- Store in `localStorage` as JSON array
- Key: `calls_data`
- Simple array of call objects

## Simple Analysis

### Word Count
- Split transcript by spaces and count

### Duration
- Look for timestamp patterns like "00:05:30" or "5:30"
- Calculate difference between first and last timestamp
- If no timestamps found, estimate: ~150 words per minute = ~90 seconds per 225 words

### Action Items
- Count lines that contain: "action", "todo", "follow up", "need to", "will do" (case insensitive)

## User Flow

1. **Add Call**
   - Select date (defaults to today)
   - Paste transcript in textarea
   - Click "Save"
   - Call appears in history below

2. **View History**
   - See list of all saved calls
   - Click any call to expand and see full transcript
   - Click delete to remove a call

That's it! Simple and straightforward.

