class EssayReviewApp {
    constructor() {
        this.currentView = 'draft';
        this.essayData = null;
        this.reviewResults = null;
        
        this.initializeElements();
        this.bindEvents();
        this.updateWordCount();
    }

    initializeElements() {
        // Input elements
        this.essayPrompt = document.getElementById('essayPrompt');
        this.studentNotes = document.getElementById('studentNotes');
        this.essayText = document.getElementById('essayText');
        this.wordCount = document.getElementById('wordCount');
        
        // Control elements
        this.viewSelector = document.getElementById('viewSelector');
        this.startReviewBtn = document.getElementById('startReview');
        this.newReviewBtn = document.getElementById('newReview');
        this.copyFinalBtn = document.getElementById('copyFinal');
        
        // Display elements
        this.editorFeedback = document.getElementById('editorFeedback');
        this.essayContent = document.getElementById('essayContent');
    }

    bindEvents() {
        // Text input events
        this.essayText.addEventListener('input', () => this.updateWordCount());
        this.essayPrompt.addEventListener('input', () => this.autoResize(this.essayPrompt));
        this.studentNotes.addEventListener('input', () => this.autoResize(this.studentNotes));
        
        // Control events
        this.viewSelector.addEventListener('change', (e) => this.switchView(e.target.value));
        this.startReviewBtn.addEventListener('click', () => this.startReview());
        this.newReviewBtn.addEventListener('click', () => this.resetApp());
        this.copyFinalBtn.addEventListener('click', () => this.copyFinalEssay());
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                if (this.startReviewBtn.style.display !== 'none') {
                    this.startReview();
                }
            }
        });
        
        // Disable view selector initially
        this.viewSelector.disabled = true;
    }

    updateWordCount() {
        const text = this.essayText.value.trim();
        const wordCount = text ? text.split(/\s+/).length : 0;
        this.wordCount.textContent = `WORD COUNT: ${wordCount}`;
    }

    autoResize(textarea) {
        textarea.style.height = 'auto';
        textarea.style.height = Math.max(60, textarea.scrollHeight) + 'px';
    }

    async startReview() {
        const essayText = this.essayText.value.trim();
        
        if (!essayText) {
            alert('Please enter your essay text before starting the review.');
            return;
        }

        // Show loading state
        this.startReviewBtn.textContent = 'Analyzing...';
        this.startReviewBtn.disabled = true;
        
        // Update editor feedback
        this.editorFeedback.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <div style="width: 20px; height: 20px; border: 2px solid #155724; border-top: 2px solid transparent; border-radius: 50%; animation: spin 1s linear infinite;"></div>
                <span>AI is analyzing your essay... This may take a few moments.</span>
            </div>
        `;

        try {
            // Simulate AI processing
            await new Promise(resolve => setTimeout(resolve, 3000));
            
            // Generate AI review
            this.reviewResults = await this.generateAIReview(essayText);
            
            // Update UI with results
            this.displayResults();
            
        } catch (error) {
            console.error('Error during review:', error);
            this.editorFeedback.innerHTML = `
                <p style="color: #721c24;">An error occurred while analyzing your essay. Please try again.</p>
            `;
        } finally {
            this.startReviewBtn.textContent = 'Start AI Review';
            this.startReviewBtn.disabled = false;
        }
    }

    async generateAIReview(essayText) {
        // Mock AI review generation - replace with actual Gemini API call
        const mockComments = [
            {
                type: 'grammar',
                originalText: 'Reinforcemint learnin',
                replacement: 'Reinforcement learning',
                feedback: 'Consider using "Reinforcement learning" for correct spelling and professional tone in academic writing.',
                startIndex: 0,
                endIndex: 19
            },
            {
                type: 'content',
                originalText: 'messin up a lot',
                replacement: 'making errors through trial and error',
                feedback: 'Consider using more formal academic language instead of colloquial expressions.',
                startIndex: 85,
                endIndex: 100
            },
            {
                type: 'grammar',
                originalText: 'It kinda like train dog',
                replacement: 'It is similar to training a dog',
                feedback: 'Use complete sentences and formal language in academic writing.',
                startIndex: 130,
                endIndex: 153
            },
            {
                type: 'content',
                originalText: 'who know',
                replacement: 'as future applications may include',
                feedback: 'Replace informal expressions with more precise academic language.',
                startIndex: 450,
                endIndex: 458
            }
        ];

        const highlightedText = essayText
            .replace(/Reinforcemint learnin/g, '<span class="grammar-highlight" data-comment="0" onclick="showCommentModal(0)" title="Consider using \'Reinforcement learning\' for correct spelling and professional tone in academic writing.">Reinforcemint learnin</span>')
            .replace(/messin up a lot/g, '<span class="content-highlight" data-comment="1" onclick="showCommentModal(1)" title="Consider using more formal academic language instead of colloquial expressions.">messin up a lot</span>')
            .replace(/It kinda like train dog/g, '<span class="grammar-highlight" data-comment="2" onclick="showCommentModal(2)" title="Use complete sentences and formal language in academic writing.">It kinda like train dog</span>')
            .replace(/who know/g, '<span class="content-highlight" data-comment="3" onclick="showCommentModal(3)" title="Replace informal expressions with more precise academic language.">who know</span>');

        const finalText = essayText
            .replace(/Reinforcemint learnin/g, '<span class="deletion-highlight" data-comment="0" onclick="showCommentModal(0)" title="Consider using \'Reinforcement learning\' for correct spelling and professional tone in academic writing.">Reinforcemint learnin</span><span class="addition-highlight"> Reinforcement learning</span>')
            .replace(/messin up a lot/g, '<span class="deletion-highlight" data-comment="1" onclick="showCommentModal(1)" title="Consider using more formal academic language instead of colloquial expressions.">messin up a lot</span><span class="addition-highlight"> making errors through trial and error</span>')
            .replace(/It kinda like train dog/g, '<span class="deletion-highlight" data-comment="2" onclick="showCommentModal(2)" title="Use complete sentences and formal language in academic writing.">It kinda like train dog</span><span class="addition-highlight"> It is similar to training a dog</span>')
            .replace(/who know/g, '<span class="deletion-highlight" data-comment="3" onclick="showCommentModal(3)" title="Replace informal expressions with more precise academic language.">who know</span><span class="addition-highlight"> as future applications may include</span>');

        const finalizedText = essayText
            .replace('Reinforcemint learnin', 'Reinforcement learning')
            .replace('messin up a lot', 'making errors through trial and error')
            .replace('It kinda like train dog', 'It is similar to training a dog')
            .replace('who know', 'as future applications may include');

        return {
            comments: mockComments,
            highlightedText: highlightedText,
            finalText: finalText,
            finalizedText: finalizedText,
            feedback: `Your essay shows good understanding of reinforcement learning concepts, but needs improvement in academic writing style and technical accuracy. I've suggested corrections for spelling errors and more formal language to enhance the professional tone of your writing.`
        };
    }

    displayResults() {
        // Update editor feedback
        this.editorFeedback.innerHTML = `
            <p>${this.reviewResults.feedback}</p>
        `;

        // Show action buttons
        this.startReviewBtn.style.display = 'none';
        this.newReviewBtn.style.display = 'inline-block';
        this.copyFinalBtn.style.display = 'inline-block';

        // Enable view selector
        this.viewSelector.disabled = false;
        
        // Switch to edit view to show comments
        this.viewSelector.value = 'edit';
        this.switchView('edit');
    }

    switchView(view) {
        this.currentView = view;
        
        switch (view) {
            case 'draft':
                this.showDraftView();
                break;
            case 'edit':
                this.showEditView();
                break;
            case 'final':
                this.showFinalView();
                break;
        }
    }

    showDraftView() {
        this.essayContent.innerHTML = `
            <div style="padding: 20px; background: white; border-radius: 4px; border: 1px solid #ddd; min-height: 400px; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${this.essayText.value}</div>
        `;
    }

    showEditView() {
        if (!this.reviewData) {
            this.showDraftView();
            return;
        }

        const highlightedText = this.reviewData.highlightedText || this.reviewData.finalText || this.essayText.value;
        
        this.essayContent.innerHTML = `
            <div style="padding: 20px; background: white; border-radius: 4px; border: 1px solid #ddd; min-height: 400px; font-size: 14px; line-height: 1.6; color: black;">
                ${highlightedText}
            </div>
            <style>
                /* Interactive suggestions - require student thinking and clicking */
                .grammar-highlight {
                    background-color: rgba(251, 191, 36, 0.4);
                    border-bottom: 2px solid #f59e0b;
                    cursor: pointer;
                    padding: 2px 4px;
                    border-radius: 3px;
                    color: black !important;
                }
                .content-highlight {
                    background-color: rgba(251, 191, 36, 0.4);
                    border-bottom: 2px solid #f59e0b;
                    cursor: pointer;
                    padding: 2px 4px;
                    border-radius: 3px;
                    color: black !important;
                }
                
                /* Automatic changes - already made by the model */
                .auto-addition {
                    background-color: rgba(22, 163, 74, 0.3);
                    color: black !important;
                    padding: 1px 2px;
                    border-radius: 2px;
                }
                .auto-deletion {
                    background-color: rgba(239, 68, 68, 0.3);
                    text-decoration: line-through;
                    color: black !important;
                    padding: 1px 2px;
                    border-radius: 2px;
                }
                
                /* Hover effects for interactive suggestions only */
                .grammar-highlight:hover, .content-highlight:hover {
                    background-color: rgba(251, 191, 36, 0.6);
                }
            </style>
        `;

        // Make showCommentModal globally available
        window.showCommentModal = (index) => {
            const comment = this.reviewResults.comments[index];
            alert(`${comment.type.toUpperCase()} SUGGESTION:\n\n${comment.feedback}${comment.replacement ? `\n\nSuggested replacement: "${comment.replacement}"` : ''}`);
        };
    }

    showFinalView() {
        if (!this.reviewData) {
            this.showDraftView();
            return;
        }

        const finalText = this.reviewData.finalText || this.reviewData.finalizedText || this.essayText.value;
        
        this.essayContent.innerHTML = `
            <div style="padding: 20px; background: white; border-radius: 4px; border: 1px solid #ddd; min-height: 400px; font-size: 14px; line-height: 1.6; color: black;">
                ${finalText}
            </div>
            <style>
                .grammar-highlight {
                    background-color: rgba(251, 191, 36, 0.4);
                    border-bottom: 2px solid #f59e0b;
                    cursor: pointer;
                    padding: 2px 4px;
                    border-radius: 3px;
                    color: black !important;
                }
                .content-highlight {
                    background-color: rgba(251, 191, 36, 0.4);
                    border-bottom: 2px solid #f59e0b;
                    cursor: pointer;
                    padding: 2px 4px;
                    border-radius: 3px;
                    color: black !important;
                }
                .addition-highlight {
                    background-color: rgba(22, 163, 74, 0.3);
                    border-bottom: 2px solid #16a34a;
                    cursor: pointer;
                    padding: 2px 4px;
                    border-radius: 3px;
                    color: black !important;
                }
                .deletion-highlight {
                    background-color: rgba(239, 68, 68, 0.3);
                    border-bottom: 2px solid #dc2626;
                    text-decoration: line-through;
                    cursor: pointer;
                    padding: 2px 4px;
                    border-radius: 3px;
                    color: black !important;
                }
                .grammar-highlight:hover, .content-highlight:hover {
                    background-color: rgba(251, 191, 36, 0.6);
                }
                .addition-highlight:hover {
                    background-color: rgba(22, 163, 74, 0.4);
                }
                .deletion-highlight:hover {
                    background-color: rgba(239, 68, 68, 0.4);
                }
            </style>
        `;
    }

    async copyFinalEssay() {
        if (!this.reviewResults) return;
        
        try {
            await navigator.clipboard.writeText(this.reviewResults.finalizedText);
            
            const originalText = this.copyFinalBtn.textContent;
            this.copyFinalBtn.textContent = 'Copied!';
            this.copyFinalBtn.style.background = '#16a34a';
            
            setTimeout(() => {
                this.copyFinalBtn.textContent = originalText;
                this.copyFinalBtn.style.background = '#6b7280';
            }, 2000);
        } catch (error) {
            console.error('Failed to copy text:', error);
            alert('Failed to copy text. Please select and copy manually.');
        }
    }

    resetApp() {
        // Reset form
        this.essayText.value = '';
        this.essayPrompt.value = '';
        this.studentNotes.value = '';
        
        // Reset state
        this.reviewResults = null;
        this.currentView = 'draft';
        
        // Reset UI
        this.viewSelector.value = 'draft';
        this.viewSelector.disabled = true;
        this.startReviewBtn.style.display = 'inline-block';
        this.newReviewBtn.style.display = 'none';
        this.copyFinalBtn.style.display = 'none';
        
        // Reset editor feedback
        this.editorFeedback.innerHTML = `
            <p>Submit your essay below to receive comprehensive AI feedback and suggestions for improvement. The AI will analyze your writing for grammar, style, clarity, and overall effectiveness.</p>
        `;
        
        // Reset essay content to show textarea
        this.essayContent.innerHTML = `
            <textarea id="essayText" placeholder="Paste your essay here..."></textarea>
        `;
        
        // Rebind essay text element
        this.essayText = document.getElementById('essayText');
        this.essayText.addEventListener('input', () => this.updateWordCount());
        
        this.updateWordCount();
    }
}

// Global function for showing comment modals
function showCommentModal(commentIndex) {
    const app = window.essayApp;
    if (!app || !app.reviewData || !app.reviewData.comments) {
        console.error('No review data or comments available');
        return;
    }
    
    const comment = app.reviewData.comments[commentIndex];
    if (!comment) {
        console.error('Comment not found at index:', commentIndex);
        return;
    }
    
    // Create modal overlay
    const modalOverlay = document.createElement('div');
    modalOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
    `;
    
    // Create modal content
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        padding: 20px;
        border-radius: 8px;
        max-width: 500px;
        width: 90%;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    `;
    
    modalContent.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
            <h3 style="margin: 0; color: #333;">${comment.type === 'grammar' ? 'Grammar Suggestion' : 'Content Suggestion'}</h3>
            <button id="closeModal" style="background: none; border: none; font-size: 24px; cursor: pointer; color: #666;">&times;</button>
        </div>
        <div style="margin-bottom: 15px;">
            <strong>Selected text:</strong>
            <div style="background: #f5f5f5; padding: 10px; border-radius: 4px; margin-top: 5px; font-style: italic;">
                "${comment.originalText}"
            </div>
        </div>
        <div style="margin-bottom: 15px;">
            <strong>Suggestion:</strong>
            <p style="margin: 5px 0; color: #333;">${comment.feedback}</p>
        </div>
        ${comment.replacement ? `
            <div style="margin-bottom: 15px;">
                <strong>Suggested replacement:</strong>
                <div style="background: #e8f5e8; padding: 10px; border-radius: 4px; margin-top: 5px; color: #2d5a2d;">
                    "${comment.replacement}"
                </div>
            </div>
        ` : ''}
        <div style="text-align: right;">
            <button id="acceptSuggestion" style="background: #16a34a; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer; margin-right: 10px;">Accept</button>
            <button id="dismissSuggestion" style="background: #6b7280; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">Dismiss</button>
        </div>
    `;
    
    modalOverlay.appendChild(modalContent);
    document.body.appendChild(modalOverlay);
    
    // Add event listeners
    const closeModal = () => {
        document.body.removeChild(modalOverlay);
    };
    
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });
    
    document.getElementById('closeModal').addEventListener('click', closeModal);
    document.getElementById('dismissSuggestion').addEventListener('click', closeModal);
    document.getElementById('acceptSuggestion').addEventListener('click', () => {
        // Here you could implement logic to accept the suggestion
        alert('Suggestion accepted! (This would modify the text in a real implementation)');
        closeModal();
    });
}

// Add CSS animation for spinner
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.essayApp = new EssayReviewApp();
});