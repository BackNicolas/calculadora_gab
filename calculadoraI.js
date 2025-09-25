document.addEventListener('DOMContentLoaded', () => {
    const visor = document.getElementById('visor');
    const botoes = document.querySelectorAll('.btn');

    let entradaAtual = '0';
    let primeiroOperando = null;
    let operador = null;
    let aguardaSegundoOperando = false;

    atualizarVisor();

    function atualizarVisor() {
        visor.value = entradaAtual;
    }

    // Entrada geral
    function lidarComEntrada(valor) {
        if (valor === 'C') {
            reiniciarCalculadora();
            return;
        }
        if (valor === '←' || valor === 'Backspace') {
            entradaAtual = entradaAtual.slice(0, -1) || '0';
            atualizarVisor();
            return;
        }
        if (valor === '=' || valor === 'Enter') {
            lidarComOperador('=');
            return;
        }
        if (['+', '-', '*', '/'].includes(valor)) {
            lidarComOperador(valor);
            return;
        }

        // Constantes
        if (valor === 'π') {
            entradaAtual = Math.PI.toString();
            atualizarVisor();
            return;
        }
        if (valor === 'e') {
            entradaAtual = Math.E.toString();
            atualizarVisor();
            return;
        }

        // Funções científicas
        if (['sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'sinh', 'cosh', 'tanh',
            'ln', 'log', 'exp', 'x²', '√', '∛', 'xʸ', 'n!'].includes(valor)) {
            aplicarFuncao(valor);
            return;
        }

        // Números e ponto
        if ((valor >= '0' && valor <= '9') || valor === '.') {
            if (valor === '.' && entradaAtual.includes('.')) return;
            if (aguardaSegundoOperando) {
                entradaAtual = valor === '.' ? '0.' : valor;
                aguardaSegundoOperando = false;
            } else {
                entradaAtual = entradaAtual === '0' && valor !== '.' ? valor : entradaAtual + valor;
            }
        }
        atualizarVisor();
    }

    function lidarComOperador(proximoOperador) {
        const valorEntrada = parseFloat(entradaAtual);
        if (operador && aguardaSegundoOperando) {
            operador = proximoOperador;
            return;
        }
        if (primeiroOperando === null) {
            primeiroOperando = valorEntrada;
        } else if (operador) {
            const resultado = realizarCalculo[operador](primeiroOperando, valorEntrada);
            entradaAtual = `${resultado}`;
            primeiroOperando = resultado;
        }
        aguardaSegundoOperando = true;
        operador = proximoOperador;
        atualizarVisor();
    }

    const realizarCalculo = {
        '/': (a, b) => b === 0 ? 'Erro' : a / b,
        '*': (a, b) => a * b,
        '+': (a, b) => a + b,
        '-': (a, b) => a - b,
        '=': (a, b) => b
    };

    function aplicarFuncao(func) {
        let x = parseFloat(entradaAtual);
        let resultado;

        switch (func) {
            case 'sin': resultado = Math.sin(x); break;
            case 'cos': resultado = Math.cos(x); break;
            case 'tan': resultado = Math.tan(x); break;
            case 'asin': resultado = Math.asin(x); break;
            case 'acos': resultado = Math.acos(x); break;
            case 'atan': resultado = Math.atan(x); break;
            case 'sinh': resultado = Math.sinh(x); break;
            case 'cosh': resultado = Math.cosh(x); break;
            case 'tanh': resultado = Math.tanh(x); break;
            case 'ln': resultado = Math.log(x); break;
            case 'log': resultado = Math.log10(x); break;
            case 'exp': resultado = Math.exp(x); break;
            case 'x²': resultado = Math.pow(x, 2); break;
            case '√': resultado = Math.sqrt(x); break;
            case '∛': resultado = Math.cbrt(x); break;
            case 'xʸ':
                primeiroOperando = x;
                operador = 'xʸ';
                aguardaSegundoOperando = true;
                return;
            case 'n!':
                resultado = fatorial(x); break;
        }

        entradaAtual = String(resultado);
        atualizarVisor();
    }

    function fatorial(n) {
        if (n < 0) return 'Erro';
        if (n === 0) return 1;
        let res = 1;
        for (let i = 1; i <= Math.floor(n); i++) {
            res *= i;
        }
        return res;
    }

    function reiniciarCalculadora() {
        entradaAtual = '0';
        primeiroOperando = null;
        operador = null;
        aguardaSegundoOperando = false;
        atualizarVisor();
    }

    botoes.forEach(botao => {
        botao.addEventListener('click', e => {
            lidarComEntrada(e.target.textContent.trim());
        });
    });

    document.addEventListener('keydown', (evento) => {
        const tecla = evento.key;
        if (['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '+', '-', '*', '/', '.',
            'Enter', 'Backspace', 'Escape'].includes(tecla)) {
            const valor = tecla === 'Escape' ? 'C' : tecla;
            lidarComEntrada(valor);
        }
    });
});
