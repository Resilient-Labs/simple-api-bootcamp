class KanjiInfo {
    constructor() {
        this.entrySection = document.querySelector(".entry-section");
        this.entryTemplate = document.querySelector(".entry-template");
    
        this.getKanjiList();
    }

    getKanjiList() {
        fetch("https://kanjiapi.dev/v1/kanji/grade-1")
        .then(res => res.json())
        .then(data => {
            data.slice(0,9).forEach(e => this.getKanjiInfo(e));
        });
    }
    getKanjiInfo(kanji) {
        fetch(`https://kanjiapi.dev/v1/kanji/${kanji}`)
        .then(res => res.json())
        .then(data => {
            const entry = this.entryTemplate.cloneNode(true);
            this.entrySection.append(entry);
            entry.classList.remove("entry-template");
            
            entry.querySelector(".symbol").innerText = data.kanji;
            entry.querySelector(".unicode").innerText = `U+${data.unicode}`;
            
            const meaningsListElement = entry.querySelector(".meanings");
            data.meanings.forEach(meaning => {
                const liElement = document.createElement("li");
                liElement.innerText = meaning;
                meaningsListElement.append(liElement);
            });
        });
    }
}

const kanjiInfo = new KanjiInfo();