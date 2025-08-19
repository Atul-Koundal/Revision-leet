document.getElementById("addBtn").addEventListener("click", () => {
    let question = document.getElementById("question").value;
    let days = parseInt(document.getElementById("days").value);

    if (!question || !days) return;

    let nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + days);

    chrome.storage.local.get(["questions"], (data) => {
        let questions = data.questions || [];
        questions.push({ text: question, nextRevision: nextDate.toISOString() });
        chrome.storage.local.set({ questions });
    });

    document.getElementById("question").value = "";
    document.getElementById("days").value = "";
    loadQuestions();
});

function loadQuestions() {
    chrome.storage.local.get(["questions"], (data) => {
        let questions = data.questions || [];
        let dueList = document.getElementById("dueList");
        let allList = document.getElementById("allList");

        dueList.innerHTML = "";
        allList.innerHTML = "";

        let today = new Date().toDateString();

        questions.forEach((q) => {
            let li = document.createElement("li");
            li.textContent = `${q.text} - Next: ${new Date(q.nextRevision).toDateString()}`;
            allList.appendChild(li);

            if (new Date(q.nextRevision).toDateString() === today) {
                let dueItem = document.createElement("li");
                dueItem.textContent = q.text;
                dueList.appendChild(dueItem);
            }
        });
    });
}

document.addEventListener("DOMContentLoaded", loadQuestions);
