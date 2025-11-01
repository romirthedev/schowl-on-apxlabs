# ScholarOwl AI Essay Review Web App

A sleek, modern web application that provides AI-powered essay review with Google Docs-style commenting functionality. Built with a minimalistic black theme and Trae green accents.

## Features

### 🎯 Core Functionality
- **AI-Powered Essay Analysis**: Submit your essay and get comprehensive AI feedback
- **Google Docs-Style Comments**: Interactive comments and suggestions overlaid on your text
- **Three-View System**: 
  - **Draft**: Your original essay
  - **Edits**: Essay with AI comments and highlights
  - **Finalized**: Corrected version with grammar fixes applied

### 🎨 Design
- **Sleek Black Theme**: Modern, minimalistic dark interface
- **Trae Green Accents**: Professional green highlights (#16a34a)
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Smooth Animations**: Polished user experience with subtle transitions

### 🤖 AI Review Features
- **Grammar Corrections**: Identifies and suggests fixes for grammar issues
- **Content Suggestions**: Provides feedback on argument strength and clarity
- **Style Improvements**: Recommends better word choices and sentence structure
- **Interactive Highlights**: Click on any highlighted text to see detailed feedback

### 💡 User Experience
- **Real-time Progress**: Visual feedback during AI analysis
- **Modal Comments**: Detailed comment view in elegant popups
- **Copy Functionality**: One-click copy of the finalized essay
- **Keyboard Shortcuts**: 
  - `Ctrl/Cmd + Enter`: Start review
  - `Escape`: Close modal
- **Auto-resize Textarea**: Automatically adjusts to content length
- **Character Counter**: Real-time character count with color coding

## How to Use

1. **Enter Your Essay**: Paste your essay text in the main textarea
2. **Optional Context**: Add essay prompt and target audience for better AI analysis
3. **Start Review**: Click "Start AI Review" and wait for analysis
4. **Review Results**: Navigate between the three tabs:
   - View your original draft
   - See AI comments and suggestions
   - Check the finalized corrected version
5. **Copy Results**: Use the copy button to get your improved essay

## Technical Implementation

### Files Structure
```
├── index.html          # Main HTML structure
├── styles.css          # Complete styling with dark theme
├── script.js           # JavaScript functionality and AI simulation
└── README.md          # This documentation
```

### Key Technologies
- **Pure HTML/CSS/JavaScript**: No external dependencies
- **CSS Grid & Flexbox**: Modern responsive layout
- **Material Icons**: Google Material Design icons
- **Inter Font**: Clean, professional typography

### AI Integration Ready
The current implementation includes a mock AI system for demonstration. To integrate with real AI services:

1. Replace the `generateAIReview()` method in `script.js`
2. Add your Gemini API key and endpoint
3. Implement proper error handling for API calls
4. Add rate limiting and usage tracking

## Browser Compatibility
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Local Development

1. Clone or download the files
2. Start a local server:
   ```bash
   python3 -m http.server 8000
   ```
3. Open `http://localhost:8000` in your browser

## Customization

### Colors
The app uses CSS custom properties for easy theming. Main colors:
- Background: `#0a0a0a` (Deep black)
- Cards: `#1a1a1a` (Dark gray)
- Accent: `#16a34a` (Trae green)
- Text: `#ffffff` (White)

### Features to Add
- User authentication
- Essay history/saving
- Multiple AI models
- Export to PDF/Word
- Collaboration features
- Advanced grammar rules
- Plagiarism detection

## Performance
- Lightweight: ~50KB total size
- Fast loading: No external dependencies
- Smooth animations: 60fps transitions
- Mobile optimized: Touch-friendly interface

## Security Notes
- Client-side only (no data stored on servers)
- No external API calls in demo mode
- Safe for sensitive documents
- HTTPS recommended for production

---

**Built with ❤️ for better writing**

*Powered by ScholarOwl AI • Built with Gemini AI Technology*