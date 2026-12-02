# Character and Word Counter

A small, beginner-friendly website that counts characters, words and
sentences as you type. It is built with only HTML, CSS and Vanilla
JavaScript.

## Features

- Live character count (including spaces and punctuation)
- Live word count (multiple spaces are ignored)
- Live sentence count (based on `.`, `!` and `?`)
- Clear Text button
- Copy Text button
- Helpful messages for empty text and copy/clear actions
- A short summary of the text statistics
- Responsive layout for desktop, tablet and mobile

## Project files

```
character-word-counter/
|
|-- index.html   -> page structure
|-- style.css    -> colours, spacing and responsive layout
|-- script.js    -> counters and button actions
|-- README.md    -> this file
```

## How to run the project

1. Download or open the project folder.
2. Double-click `index.html` to open it in a web browser.
3. Start typing or paste text into the textarea.

No installation or build tools are needed.

## How the JavaScript works

- The `input` event runs `updateCounts()` every time the text changes.
- Characters are counted using `text.length`.
- Words are counted with `text.trim().split(/\s+/)`.
- Sentences are counted by finding `.`, `!` and `?` characters with a
  regular expression.
- The Copy button uses the Clipboard API, with an older browser fallback.

## Notes

Sentence counting is intentionally simple. Punctuation inside numbers or
short forms (for example `3.14`) is also counted as a sentence ending. This
keeps the logic easy to read for beginners.

## What you can practise

- Selecting elements with `document.getElementById()`
- Handling user input with event listeners
- Updating the page without reloading it
- Using string methods and regular expressions
- Writing responsive CSS with media queries
v
