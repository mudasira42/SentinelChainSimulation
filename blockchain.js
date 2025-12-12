let blockNumber = 2000;

function fakeWallet() {
    return "0x" + Math.random().toString(16).substring(2, 10) + "..." +
           Math.random().toString(16).substring(2, 6);
}

function fakeTxHash() {
    return "0x" + [...Array(64)].map(() =>
        Math.floor(Math.random() * 16).toString(16)
    ).join('');
}

function writeToBlockchain(severity) {
    const block = ++blockNumber;
    const tx = fakeTxHash();
    const time = new Date().toLocaleTimeString();

    return { block, tx, time, severity };
}
