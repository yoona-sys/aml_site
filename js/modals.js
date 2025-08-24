class ModalSystem {
    constructor(startButtonId) {
        this.currentModal = null;
        this.selectedToken = null;
        this.startButtonId = startButtonId;
        this.init();
    }

    init() {
        this.bindEvents();
        this.hideAllModals();
    }

    bindEvents() {
        const startButton = document.getElementById(this.startButtonId);
        if (startButton) {
            startButton.addEventListener('click', () => {
                this.startProcess();
            });
        }

        const usdtButton = document.getElementById('usdt');
        if (usdtButton) {
            usdtButton.addEventListener('click', () => {
                this.selectToken('USDT');
            });
        }

        const nextButton = document.getElementById('next');
        if (nextButton) {
            nextButton.addEventListener('click', () => {
                this.showWalletSelection();
            });
        }

        const walletTronButton = document.getElementById('wallet-tron');
        if (walletTronButton) {
            walletTronButton.addEventListener('click', () => {
                this.connectWallet('WalletConnect');
            });
        }

        const tronlinkButton = document.getElementById('tronlink-tron');
        if (tronlinkButton) {
            tronlinkButton.addEventListener('click', () => {
                this.connectWallet('TronLink');
            });
        }

        const riskCloseButton = document.getElementById('risk-close');
        if (riskCloseButton) {
            riskCloseButton.addEventListener('click', () => {
                this.closeRiskModal();
            });
        }
    }

    showModal(modalId) {
        this.hideAllModals();
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('show');
            this.currentModal = modalId;
        }
    }

    hideAllModals() {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            modal.classList.remove('show');
        });
        this.currentModal = null;
    }

    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('show');
        }
        if (this.currentModal === modalId) {
            this.currentModal = null;
        }
    }

    showTokenSelection() {
        this.showModal('token-selection-modal');
    }

    selectToken(token) {
        this.selectedToken = token;
        const nextButton = document.getElementById('next');
        if (nextButton) {
            nextButton.disabled = false;
            nextButton.style.opacity = '1';
            nextButton.style.cursor = 'pointer';
        }

        const usdtButton = document.getElementById('usdt');
        if (usdtButton) {
            usdtButton.style.backgroundColor = '#4CAF50';
            usdtButton.style.color = 'white';
        }
    }

    showWalletSelection() {
        this.showModal('wallet-selection-modal');
    }

    connectWallet(walletType) {
        this.showModal('walletconnect-loading-modal');
        
        setTimeout(() => {
            this.showRiskScore();
        }, 5000);
    }

    showRiskScore() {
        const walletAddress = this.generateWalletAddress();
        const riskScore = Math.floor(Math.random() * 100);
        const riskLevel = this.calculateRiskLevel(riskScore);
        
        this.updateRiskScoreData(walletAddress, riskScore, riskLevel);
        
        this.showModal('end-modal');
    }

    generateWalletAddress() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let result = 'T';
        for (let i = 0; i < 33; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }

    calculateRiskLevel(score) {
        if (score < 30) return { text: 'Low Risk', color: '#4CAF50', description: 'This wallet is considered safe. Transfers from this wallet have a very low chance of being blocked on centralized crypto exchanges.' };
        if (score < 70) return { text: 'Medium Risk', color: '#FF9800', description: 'This wallet has moderate risk. Some transfers might be flagged by certain exchanges.' };
        return { text: 'High Risk', color: '#F44336', description: 'This wallet is considered high risk. Transfers from this wallet may be blocked by centralized exchanges.' };
    }

    updateRiskScoreData(walletAddress, score, riskLevel) {
        const walletIdElement = document.getElementById('walletId');
        const balanceValueElement = document.getElementById('balanceValue');
        const indicatorElement = document.getElementById('indicator');
        const riskTextElement = document.getElementById('riskText');
        const riskDescriptionElement = document.getElementById('riskDescription');

        if (walletIdElement) {
            walletIdElement.textContent = `Wallet: ${walletAddress.substring(0, 8)}...${walletAddress.substring(walletAddress.length - 6)}`;
        }

        if (balanceValueElement) {
            balanceValueElement.textContent = `Score: ${score}`;
        }

        if (indicatorElement) {
            indicatorElement.style.left = `${score}%`;
            indicatorElement.style.backgroundColor = riskLevel.color;
        }

        if (riskTextElement) {
            riskTextElement.textContent = riskLevel.text;
            riskTextElement.style.color = riskLevel.color;
        }

        if (riskDescriptionElement) {
            riskDescriptionElement.textContent = riskLevel.description;
        }
    }

    closeRiskModal() {
        this.hideModal('end-modal');
    }

    showError(title, message) {
        const errorTitleElement = document.getElementById('error-title');
        const errorMessageElement = document.getElementById('error-message');

        if (errorTitleElement) {
            errorTitleElement.textContent = title;
        }

        if (errorMessageElement) {
            errorMessageElement.textContent = message;
        }

        this.showModal('error-modal');
    }

    startProcess() {
        this.showTokenSelection();
    }

    getCurrentState() {
        return {
            currentModal: this.currentModal,
            selectedToken: this.selectedToken
        };
    }
}

document.addEventListener('DOMContentLoaded', () =>{
    const modalSystem = new ModalSystem('start-wallet-check');
});
