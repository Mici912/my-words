<img src="icons/icon-192.png" width="96" alt="App icon: two cards with the letters A and Я">

# My words

A small vocabulary app for learning English or Bulgarian, made for a phone.

- **A–Z / А–Я:** pick a letter, then a two-letter pair, to open its words with IPA, CEFR level, translation, meaning and an example. There are 941 English and 2,057 Bulgarian words.
- **Ticks and filters:** mark a word *Learn* or *I know it*, and filter by level or by tick.
- **To learn:** practise up to 15 words at a time with cards or by typing.
- **Correct me:** marks mistakes while you write and corrects each finished sentence.
- **Your own words:** add words and edit any entry.

## Run it

There is no build step. Serve the folder and open it in a browser:

```
python3 -m http.server 8000
```

Then go to http://localhost:8000.

## What works outside Claude

The app was built as a Claude artifact. Opened anywhere else:

| Feature | Outside Claude |
| --- | --- |
| Words, filters, practice, writing entries by hand | Works |
| Pink marks on English spelling and common grammar slips | Works |
| Saved ticks, words and notes | Kept in that browser, and in a private backup after signing in with Google |
| Listening to a word | Uses the browser's own voice, if it has one for the language |
| Filling in a new word | Looked up in free online dictionaries, so check the result; rare Bulgarian words may need filling in by hand |
| Correcting finished sentences | Not available |

## Files

| File | What it holds |
| --- | --- |
| `index.html` | The whole app: page, styles and code |
| `words.js`, `words-bg.js` | The English and Bulgarian words, one per line |
| `mine.js` | The owner's own entries and ticks, added once to each browser that opens the app. Delete it to start empty |
| `backup.js` | Google sign-in and the private backup (Firebase). To use your own project, change the connection details |
| `suggest.js` | Words offered while typing a new one |
| `spell.js` | English word forms for marking spelling mistakes |
| `stress/` | Where the stress falls in Bulgarian words, for the IPA of new entries (MPL 1.1, see its README) |
| `icons/` | The app icon as PNG |

To add a word, add a line in the format described at the top of the word file. The entries, stress marks and levels were written with Claude and have not been checked against a dictionary.

## Backup rules

The Firestore rules allow a signed-in person to open only their own lists:

```
match /users/{uid}/{list}/{word} {
  allow read, delete: if request.auth != null && request.auth.uid == uid;
  allow create, update: if request.auth != null && request.auth.uid == uid
    && list in ['en', 'bg', 'en-words', 'bg-words', 'notes'];
}
```

## Credits

`suggest.js` and `spell.js` are derived from the SCOWL word lists. See `suggest-licence.txt`.

Outside Claude, new entries are looked up with the [Free Dictionary API](https://dictionaryapi.dev/), [Wiktionary](https://www.wiktionary.org/) (CC BY-SA), [Tatoeba](https://tatoeba.org/) (CC BY 2.0 FR), Bulgarian [Wikisource](https://bg.wikisource.org/) and [Wikipedia](https://bg.wikipedia.org/) (CC BY-SA) and [MyMemory](https://mymemory.translated.net/). The word you type is sent to those services.
