document.getElementById('form-notas').addEventListener('submit', function(e) {
    e.preventDefault(); // Impede o envio padrão do formulário

    // 1. Obter e Validar as Notas
    // Pega os valores dos inputs e converte para número
    const notas = {
        b1n1: parseFloat(document.getElementById('b1n1').value),
        b1n2: parseFloat(document.getElementById('b1n2').value),
        b2n1: parseFloat(document.getElementById('b2n1').value),
        b2n2: parseFloat(document.getElementById('b2n2').value),
        b3n1: parseFloat(document.getElementById('b3n1').value),
        b3n2: parseFloat(document.getElementById('b3n2').value),
        b4n1: parseFloat(document.getElementById('b4n1').value),
        b4n2: parseFloat(document.getElementById('b4n2').value)
    };

    // Função para verificar se a nota é válida (número entre 0 e 10)
    const isNotaValida = (nota) => !isNaN(nota) && nota >= 0 && nota <= 10;

    // Verifica se todas as notas são válidas
    for (let key in notas) {
        if (!isNotaValida(notas[key])) {
            alert("Por favor, preencha todas as notas com valores entre 0 e 10.");
            return; // Interrompe o cálculo
        }
    }

    // 2. Cálculo das Médias Bimestrais
    // Média Bimestral = (Nota 1 + Nota 2) / 2
    const mediaBimestre = (n1, n2) => (n1 + n2) / 2;

    const media1 = mediaBimestre(notas.b1n1, notas.b1n2);
    const media2 = mediaBimestre(notas.b2n1, notas.b2n2);
    const media3 = mediaBimestre(notas.b3n1, notas.b3n2);
    const media4 = mediaBimestre(notas.b4n1, notas.b4n2);

    // 3. Exibir Médias Bimestrais
    document.getElementById('mediaB1').textContent = `Média: ${media1.toFixed(2)}`;
    document.getElementById('mediaB2').textContent = `Média: ${media2.toFixed(2)}`;
    document.getElementById('mediaB3').textContent = `Média: ${media3.toFixed(2)}`;
    document.getElementById('mediaB4').textContent = `Média: ${media4.toFixed(2)}`;


    // 4. Cálculo da Média Anual
    // Média Anual = (Média B1 + Média B2 + Média B3 + Média B4) / 4
    const mediaAnual = (media1 + media2 + media3 + media4) / 4;

    // 5. Exibir Resultado Final
    const resultadoDiv = document.getElementById('resultado-anual');
    const mediaFormatada = mediaAnual.toFixed(2);
    let status = '';
    let classeStatus = '';

    // Defina o critério de aprovação (ex: >= 7.0)
    if (mediaAnual >= 7.0) {
        status = 'APROVADO(A)';
        classeStatus = 'aprovado';
    } else {
        status = 'REPROVADO(A)';
        classeStatus = 'reprovado';
    }

    resultadoDiv.innerHTML = `
        <h3>Resultado Final</h3>
        <p>Média Final Anual: <strong>${mediaFormatada}</strong></p>
        <p>Situação: <span class="status-final">${status}</span></p>
    `;
    
    // Aplica a classe de estilo
    resultadoDiv.className = `resultado ${classeStatus}`;
});