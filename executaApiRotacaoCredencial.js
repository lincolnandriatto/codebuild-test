async function execute(){

    let result = await fetch('https://ljvjm3ah86.execute-api.sa-east-1.amazonaws.com/dev/rotacao');
    console.log('result:', result);
    let jsonData = await result.json();
    console.log('JSON Data:', jsonData);
}

module.exports = {
    executa: execute
}