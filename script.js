// Password Generator JavaScript
class PasswordGenerator {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.generatePassword(); // Generate initial password
    }

    initializeElements() {
        // Password display elements
        this.passwordOutput = document.getElementById('passwordOutput');
        this.copyBtn = document.getElementById('copyBtn');
        this.strengthIndicator = document.getElementById('strengthIndicator');
        this.strengthText = document.getElementById('strengthText');

        // Control elements
        this.passwordLength = document.getElementById('passwordLength');
        this.lengthValue = document.getElementById('lengthValue');
        this.includeUppercase = document.getElementById('includeUppercase');
        this.includeLowercase = document.getElementById('includeLowercase');
        this.includeNumbers = document.getElementById('includeNumbers');
        this.includeSymbols = document.getElementById('includeSymbols');
        this.excludeChars = document.getElementById('excludeChars');

        // Button elements
        this.generateBtn = document.getElementById('generateBtn');
        this.regenerateBtn = document.getElementById('regenerateBtn');

        // Notification element
        this.notification = document.getElementById('notification');

        // Character sets
        this.characterSets = {
            uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
            lowercase: 'abcdefghijklmnopqrstuvwxyz',
            numbers: '0123456789',
            symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
        };
    }

    bindEvents() {
        // Length slider
        this.passwordLength.addEventListener('input', () => {
            this.lengthValue.textContent = this.passwordLength.value;
            this.generatePassword();
        });

        // Checkbox changes
        [this.includeUppercase, this.includeLowercase, this.includeNumbers, this.includeSymbols].forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                this.validateCharacterOptions();
                this.generatePassword();
            });
        });

        // Exclude characters input
        this.excludeChars.addEventListener('input', () => {
            this.generatePassword();
        });

        // Generate button
        this.generateBtn.addEventListener('click', () => {
            this.generatePassword();
        });

        // Regenerate button
        this.regenerateBtn.addEventListener('click', () => {
            this.generatePassword();
        });

        // Copy button
        this.copyBtn.addEventListener('click', () => {
            this.copyPassword();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'Enter') {
                this.generatePassword();
            }
            if (e.ctrlKey && e.key === 'c' && e.target === this.passwordOutput) {
                e.preventDefault();
                this.copyPassword();
            }
        });
    }

    validateCharacterOptions() {
        const hasOptions = this.includeUppercase.checked || 
                          this.includeLowercase.checked || 
                          this.includeNumbers.checked || 
                          this.includeSymbols.checked;

        if (!hasOptions) {
            // If no options are selected, enable lowercase by default
            this.includeLowercase.checked = true;
        }
    }

    generatePassword() {
        this.validateCharacterOptions();

        const length = parseInt(this.passwordLength.value);
        const excludeChars = this.excludeChars.value;

        // Build character pool
        let characterPool = '';
        
        if (this.includeUppercase.checked) {
            characterPool += this.characterSets.uppercase;
        }
        if (this.includeLowercase.checked) {
            characterPool += this.characterSets.lowercase;
        }
        if (this.includeNumbers.checked) {
            characterPool += this.characterSets.numbers;
        }
        if (this.includeSymbols.checked) {
            characterPool += this.characterSets.symbols;
        }

        // Remove excluded characters
        if (excludeChars) {
            characterPool = characterPool.split('').filter(char => !excludeChars.includes(char)).join('');
        }

        if (characterPool.length === 0) {
            this.passwordOutput.value = 'Please select at least one character type';
            this.updatePasswordStrength(0);
            return;
        }

        // Generate password
        let password = '';
        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * characterPool.length);
            password += characterPool[randomIndex];
        }

        this.passwordOutput.value = password;
        this.updatePasswordStrength(this.calculatePasswordStrength(password));
    }

    calculatePasswordStrength(password) {
        let score = 0;
        const length = password.length;

        // Length scoring
        if (length >= 8) score += 1;
        if (length >= 12) score += 1;
        if (length >= 16) score += 1;

        // Character variety scoring
        if (/[a-z]/.test(password)) score += 1;
        if (/[A-Z]/.test(password)) score += 1;
        if (/[0-9]/.test(password)) score += 1;
        if (/[^a-zA-Z0-9]/.test(password)) score += 1;

        // Pattern detection (reduce score for common patterns)
        if (/(.)\1{2,}/.test(password)) score -= 1; // Repeated characters
        if (/123|abc|qwe/i.test(password)) score -= 1; // Sequential patterns

        return Math.max(0, Math.min(4, score));
    }

    updatePasswordStrength(strength) {
        const strengthClasses = ['weak', 'fair', 'good', 'strong'];
        const strengthLabels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];

        // Remove existing strength classes
        this.strengthIndicator.className = 'strength-fill';
        
        if (strength > 0) {
            this.strengthIndicator.classList.add(strengthClasses[strength - 1]);
        }

        this.strengthText.textContent = strengthLabels[strength];
    }

    async copyPassword() {
        const password = this.passwordOutput.value;
        
        if (!password || password === 'Please select at least one character type') {
            this.showNotification('No password to copy!', 'error');
            return;
        }

        try {
            await navigator.clipboard.writeText(password);
            this.showNotification('Password copied to clipboard!', 'success');
        } catch (err) {
            // Fallback for older browsers
            this.passwordOutput.select();
            document.execCommand('copy');
            this.showNotification('Password copied to clipboard!', 'success');
        }
    }

    showNotification(message, type = 'success') {
        const notification = this.notification;
        const icon = notification.querySelector('i');
        const text = notification.querySelector('span');

        // Update notification content
        if (type === 'success') {
            icon.className = 'fas fa-check-circle';
            notification.style.background = '#2ed573';
        } else {
            icon.className = 'fas fa-exclamation-circle';
            notification.style.background = '#ff4757';
        }

        text.textContent = message;

        // Show notification
        notification.classList.add('show');

        // Hide after 3 seconds
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }
}

// Additional utility functions
class PasswordUtils {
    static generateMemorablePassword() {
        const adjectives = ['happy', 'bright', 'quick', 'strong', 'wise', 'calm', 'brave', 'kind'];
        const nouns = ['mountain', 'river', 'forest', 'ocean', 'star', 'moon', 'sun', 'wind'];
        const numbers = Math.floor(Math.random() * 9000) + 1000;
        
        const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
        const noun = nouns[Math.floor(Math.random() * nouns.length)];
        
        return `${adjective}${noun}${numbers}`;
    }

    static generatePinCode(length = 4) {
        let pin = '';
        for (let i = 0; i < length; i++) {
            pin += Math.floor(Math.random() * 10);
        }
        return pin;
    }

    static generatePassphrase(wordCount = 4) {
        const words = [
            'apple', 'banana', 'cherry', 'dragon', 'eagle', 'forest', 'garden', 'house',
            'island', 'jungle', 'knight', 'ladder', 'mountain', 'ocean', 'palace', 'queen',
            'river', 'sunset', 'tiger', 'umbrella', 'village', 'wizard', 'yellow', 'zebra'
        ];
        
        let passphrase = '';
        for (let i = 0; i < wordCount; i++) {
            const word = words[Math.floor(Math.random() * words.length)];
            passphrase += word;
            if (i < wordCount - 1) passphrase += '-';
        }
        
        return passphrase;
    }
}

// Initialize the password generator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PasswordGenerator();
    
    // Add some helpful console messages
    console.log('🔐 Password Generator initialized!');
    console.log('💡 Tips:');
    console.log('   - Use Ctrl+Enter to generate new password');
    console.log('   - Use Ctrl+C on password field to copy');
    console.log('   - Try different character combinations for variety');
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PasswordGenerator, PasswordUtils };
}
