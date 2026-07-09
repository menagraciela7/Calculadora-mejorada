export const CalculatorService = {
    evaluate(expression) {
        const sanitizedExpression = expression.trim();
        if (!sanitizedExpression) return '';

        try {
            // Contexto de ejecución seguro sin acceso al ámbito local
            const secureCalculation = new Function(`return (${sanitizedExpression})`);
            const result = secureCalculation();

            if (result === Infinity || isNaN(result)) {
                throw new Error('División por cero o indeterminación');
            }

            // Resuelve el problema de precisión decimal de JavaScript
            return Number(result.toFixed(8)).toString();
        } catch (error) {
            throw new Error('SyntaxError');
        }
    },

    isOperator(char) {
        return ['+', '-', '*', '/'].includes(char);
    }
};
