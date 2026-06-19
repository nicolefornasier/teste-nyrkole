document.getElementById("sim").addEventListener("click", function() {
    document.body.innerHTML = `
        <h1>🎉 PARABÉNS! 🎉</h1>
        <h2>Você foi oficialmente selecionado para o teste da Nini.</h2>
        <p>Os resultados podem incluir felicidade, risadas e efeitos colaterais desconhecidos.</p>
    `;
});

document.getElementById("nao").addEventListener("click", function() {
    document.body.innerHTML = `
        <h1>😭 Decepcionante...</h1>
        <h2>Eu realmente esperava mais de você.</h2>
        <p>Mas tudo bem, vou superar.</p>
    `;
});