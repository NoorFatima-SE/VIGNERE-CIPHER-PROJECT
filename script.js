function encryptMessage() {
    processMessage("encrypt");
}

function decryptMessage() {
    processMessage("decrypt");
}

function processMessage(mode) {
    const message = document.getElementById("message").value;
    const key = document.getElementById("key").value;
    const resultBox = document.getElementById("result");

    if (!message.trim() || !key.trim()) {
        resultBox.value = "Please enter both message and secret key.";
        return;
    }

    if (!/^[a-zA-Z]+$/.test(key)) {
        resultBox.value = "Key must contain English letters only.";
        return;
    }

    let result = "";
    let keyIndex = 0;

    for (let i = 0; i < message.length; i++) {
        let char = message[i];

        if (/[a-zA-Z]/.test(char)) {
            let base = char === char.toUpperCase() ? 65 : 97;

            let textValue = char.charCodeAt(0) - base;
            let keyValue = key[keyIndex % key.length]
                .toUpperCase().charCodeAt(0) - 65;

            let newValue;

            if (mode === "encrypt") {
                newValue = (textValue + keyValue) % 26;
            } else {
                newValue = (textValue - keyValue + 26) % 26;
            }

            result += String.fromCharCode(newValue + base);
            keyIndex++;
        } else {
            result += char;
        }
    }

    resultBox.value = result;
}

function clearFields() {
    document.getElementById("message").value = "";
    document.getElementById("key").value = "";
    document.getElementById("result").value = "";
}