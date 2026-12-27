const quotes =
[ {'author': "Frank Zappa", 
   'quote':  "So many books, so little time." },
 {'author':  "Marcus Tullius Cicero", 
   'quote':  "A room without books is like a body without a soul." },
 {'author': "Oscar Wilde", 
   'quote':  "Be yourself; everyone else is already taken." },
 {'author': " Mark Twain", 
   'quote':  "If you tell the truth, you don't have to remember anything." },
 {'author': "Oscar Wilde", 
   'quote':  "To live is the rarest thing in the world. Most people exist, that is all." },
 {'author': "Elbert Hubbard", 
   'quote':  "A friend is someone who knows all about you and still loves you." },
 {'author': "Mahatma Gandhi", 
   'quote':  "Live as if you were to die tomorrow. Learn as if you were to live forever." },
 {'author': "Stephen Chbosky, The Perks of Being a Wallflower", 
   'quote':  "We accept the love we think we deserve." },
]

  function getQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const selected = quotes[randomIndex];
    document.getElementById("quote").textContent = `"${selected.quote}"`;
    document.getElementById("author").textContent = `--${selected.author}`;
  }
  