import { CalculatorService } from './calculatorService.js';

class UIController {
    constructor() {
        this.display = document.getElementById('display');
        this.expression = '';
    }

    init() {
        // Escucha clicks en botones de números
        document.querySelectorAll('.btn-number').forEach(btn => {
            btn.addEventListener('click', () => this.handleNumber(btn.innerText.trim()));
        });

        // Escucha clicks en botones de operadores
        document.querySelectorAll('.btn-operator').forEach(btn => {
            btn.addEventListener('click', () => this.handleOperator(btn.innerText.trim()));
        });

        // Escucha botones de control
        document.getElementById('btn-clear')?.addEventListener('click', () => this.handleClear());
        document.getElementById('btn-equal')?.addEventListener('click', () => this.handleCalculate());
    }

    handleNumber(number) {
        this.expression += number;
        this.updateDisplay();
    }

    handleOperator(operator) {
        const lastChar = this.expression.slice(-1);
        
        if (this.expression === '' && operator !== '-') return; 
        
        if (CalculatorService.isOperator(lastChar)) {
            this.expression = this.expression.slice(0, -1) + operator;
        } else {
            this.expression += operator;
        }
        this.updateDisplay();
    }

    handleClear() {
        this.expression = '';
        this.updateDisplay();
    }

    handleCalculate() {
        if (!this.expression) return;
        
        try {
            const result = CalculatorService.evaluate(this.expression);
            this.expression = result;
            this.updateDisplay();
        } catch (error) {
            this.display.value = 'Error';
            this.expression = '';
        }
    }

    updateDisplay() {
        if (this.display) {
            this.display.value = this.expression;
        }
    }
}

// Inicialización garantizada tras la carga del DOM
document.addEventListener('DOMContentLoaded', () => {
    const calculator = new UIController();
    calculator.init();
});
