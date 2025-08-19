chrome.alarms.create("checkRevisions", { periodInMinutes: 60 });

chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === "checkRevisions") {
        chrome.storage.local.get(["questions"], (data) => {
            let questions = data.questions || [];
            let today = new Date().toDateString();

            questions.forEach((q) => {
                if (new Date(q.nextRevision).toDateString() === today) {
                    chrome.notifications.create({
                        type: "basic",
                        iconUrl: "icons/icon48.png",
                        title: "Revision Due!",
                        message: `Time to revise: ${q.text}`
                    });
                }
            });
        });
    }
});
