let walletAddress = null;

// Disable simulate button until MetaMask connects
const simulateBtn = document.getElementById("simulateBtn");
simulateBtn.disabled = true;
simulateBtn.style.filter = "grayscale(1)";
simulateBtn.style.cursor = "not-allowed";


// --------------------------------------------------
// CONNECT METAMASK (simulated for your project)
// --------------------------------------------------
document.getElementById("connectWalletBtn").onclick = () => {
    walletAddress = fakeWallet();  // from blockchain.js

    document.getElementById("walletAddress").innerHTML =
        "🟢 Connected: " + walletAddress;

    // Enable simulate button
    simulateBtn.disabled = false;
    simulateBtn.style.filter = "none";
    simulateBtn.style.cursor = "pointer";

    logToConsole(`[SYSTEM] Wallet connected → ${walletAddress}`);
};


// --------------------------------------------------
// SIMULATE THREAT EVENT (only AFTER wallet connects)
// --------------------------------------------------
simulateBtn.onclick = () => {

    // BLOCK simulation if no wallet connected
    if (!walletAddress) {
        logToConsole("[ERROR] MetaMask not connected → Cannot simulate threats.");
        showWarningPopup("Connect MetaMask before simulating threats.");
        return;
    }

    // Run ML model
    const ml = fakeMLPrediction();

    // Write event to blockchain
    const chain = writeToBlockchain(ml.severity);

    // Log to console
    logToConsole(`[ML] Severity detected: ${ml.severity}`);
    logToConsole(`[CHAIN] Block stored: #${chain.block}`);
    logToConsole(`[TX] ${chain.tx.substring(0, 30)}...`);
    logToConsole("-----------------------------------------");

    // Update chart visuals
    updateCharts(ml.radar, ml.severity);

    // Add to ledger table
    const row = `
        <tr onclick="openExplorer('${chain.tx}', '${chain.block}', '${chain.time}')">
            <td>${chain.block}</td>
            <td>${chain.tx.substring(0, 25)}...</td>
            <td>${ml.severity}</td>
            <td>${chain.time}</td>
        </tr>
    `;
    document.getElementById("ledgerTable").innerHTML =
        row + document.getElementById("ledgerTable").innerHTML;
};


// --------------------------------------------------
// BLOCKCHAIN EXPLORER POPUP
// --------------------------------------------------
function openExplorer(tx, block, time) {
    document.getElementById("explorerPopup").style.display = "block";
    document.getElementById("popTx").innerText = tx;
    document.getElementById("popBlock").innerText = block;
    document.getElementById("popTime").innerText = time;
}

document.getElementById("closePopup").onclick = () => {
    document.getElementById("explorerPopup").style.display = "none";
};


// --------------------------------------------------
// Warning Toast Popup
// --------------------------------------------------
function showWarningPopup(msg) {
    const div = document.createElement("div");
    div.innerHTML = "⚠️ " + msg;

    div.style = `
        position: fixed;
        top: 20px; right: 20px;
        background: rgba(255, 80, 80, 0.18);
        padding: 12px 18px;
        border-radius: 6px;
        color: #ff9b9b;
        border-left: 4px solid #ff5252;
        backdrop-filter: blur(6px);
        font-size: 14px;
        z-index: 9999;
    `;

    document.body.appendChild(div);
    setTimeout(() => div.remove(), 2500);
}
