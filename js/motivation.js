const motivationalQuotes = [
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "The only way to do great work is to love what you do.",
        author: "Steve Jobs"
    },
    {
        text: "Don't watch the clock; do what it does. Keep going.",
        author: "Sam Levenson"
    },
    {
        text: "The future belongs to those who believe in the beauty of their dreams.",
        author: "Eleanor Roosevelt"
    },
    {
        text: "It always seems impossible until it's done.",
        author: "Nelson Mandela"
    },
    {
        text: "Your time is limited, don't waste it living someone else's life.",
        author: "Steve Jobs"
    },
    {
        text: "The only limit to our realization of tomorrow will be our doubts of today.",
        author: "Franklin D. Roosevelt"
    },
    {
        text: "Act as if what you do makes a difference. It does.",
        author: "William James"
    }
];

const newQuoteBtn = document.querySelector('.new-quote');
const quoteEl = document.querySelector('.quote');
const authorEl = document.querySelector('.author');

function getMotivation() {
    const random = motivationalQuotes[
        Math.floor(Math.random() * motivationalQuotes.length)
    ];
    quoteEl.textContent = random.text;
    authorEl.textContent = random.author;
}

newQuoteBtn.addEventListener("click", getMotivation);
