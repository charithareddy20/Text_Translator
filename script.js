
const inputText = document.getElementById("inputText");
const translatedText = document.getElementById("translatedText");
const languageSelect = document.getElementById("languageSelect");

const translateBtn = document.getElementById("translateBtn");
const listenBtn = document.getElementById("listenBtn");
const stopBtn = document.getElementById("stopBtn");

// TRANSLATE BUTTON
translateBtn.addEventListener("click", async () => {
    const text = inputText.value.trim();
    const targetLanguage = languageSelect.value;

    if (text === "") {
        alert("Please enter some text!");
        return;
    }

    translateBtn.disabled = true;
    translateBtn.textContent = "Translating...";

    try {
        const url =
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${targetLanguage}`;

        const response = await fetch(url);
        const data = await response.json();

        if (data.responseStatus !== 200) {
            throw new Error("Translation failed");
        }

        translatedText.value = data.responseData.translatedText;

    } catch (error) {
        alert("Unable to translate. Please try again.");
        console.error(error);
    } finally {
        translateBtn.disabled = false;
        translateBtn.textContent = "Translate";
    }
});

// LISTEN BUTTON
listenBtn.addEventListener("click", () => {
    const text = translatedText.value.trim();

    if (text === "") {
        alert("Please translate the text first!");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    const languageCodes = {
        te: "te-IN",
        hi: "hi-IN",
        ta: "ta-IN",
        kn: "kn-IN"
    };

    speech.lang = languageCodes[languageSelect.value];

    window.speechSynthesis.speak(speech);
});

// STOP BUTTON
stopBtn.addEventListener("click", () => {
    window.speechSynthesis.cancel();
});
