(function() {
    let titleEl = document.querySelector("div[data-cy='question-title']");
    let problemTitle = titleEl ? titleEl.innerText : document.title;
    let problemURL = window.location.href;

    // Send message to popup
    chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
        if (msg.action === "getProblemInfo") {
            sendResponse({ title: problemTitle, url: problemURL });
        }
    });
})();
