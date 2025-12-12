function logToConsole(message) {
    const el = document.getElementById("consoleOutput");
    el.innerHTML += message + "<br>";
    el.scrollTop = el.scrollHeight;
}

setInterval(() => {
    const ip = `${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}`;
    logToConsole(`[AUTO] Scanning traffic from ${ip}`);
}, 2000);
