// Get the elements we need from the page
const textInput = document.getElementById("text-input");
const characterCount = document.getElementById("character-count");
const wordCount = document.getElementById("word-count");
const sentenceCount = document.getElementById("sentence-count");
const summary = document.getElementById("summary");
const emptyMessage = document.getElementById("empty-message");
const actionStatus = document.getElementById("action-status");
const clearButton = document.getElementById("clear-button");
const copyButton = document.getElementById("copy-button");

// Count words by splitting the text wherever there is space
function countWords(text) {
  const cleanText = text.trim();

  if (cleanText === "") {
    return 0;
  }

  return cleanText.split(/\s+/).length;
}

// Count sentence-ending punctuation: . ! and ?
function countSentences(text) {
  const matches = text.match(/[.!?]+/g);
  return matches ? matches.length : 0;
}

// Update all counters and messages
function updateCounts() {
  const text = textInput.value;
  const characters = text.length;
  const words = countWords(text);
  const sentences = countSentences(text);

  characterCount.textContent = characters;
  wordCount.textContent = words;
  sentenceCount.textContent = sentences;

  // Spaces and line breaks alone do not count as real text
  if (text.trim().length === 0) {
    if (text.length === 0) {
      emptyMessage.textContent = "No text yet - start typing below.";
    } else {
      emptyMessage.textContent = "Only spaces so far - add some words.";
    }

    emptyMessage.classList.remove("is-hidden");
    summary.textContent = "Your summary will appear here once you start typing.";
  } else {
    emptyMessage.classList.add("is-hidden");
    summary.textContent =
      "You have written " +
      characters +
      " characters, " +
      words +
      " words and " +
      sentences +
      " sentences.";
  }
}

// Show a short message below the textarea
function showStatus(message) {
  actionStatus.textContent = message;
}

// Clear the textarea and reset the counters
function clearText() {
  if (textInput.value.length === 0) {
    showStatus("There is nothing to clear.");
    textInput.focus();
    return;
  }

  textInput.value = "";
  updateCounts();
  showStatus("Text cleared.");
  textInput.focus();
}

// Copy the text using the Clipboard API
function copyText() {
  const text = textInput.value;

  if (text.length === 0) {
    showStatus("There is nothing to copy yet.");
    textInput.focus();
    return;
  }

  function copiedSuccessfully() {
    showStatus("Text copied to clipboard.");
    window.setTimeout(function () {
      actionStatus.textContent = "";
    }, 2500);
  }

  // Use the older copy method if the Clipboard API is not available
  function copyWithFallback() {
    textInput.focus();
    textInput.select();

    const copyWorked = document.execCommand("copy");
    textInput.setSelectionRange(text.length, text.length);

    if (copyWorked) {
      copiedSuccessfully();
    } else {
      showStatus("Copy failed. Please select the text and copy it manually.");
    }
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(copiedSuccessfully).catch(copyWithFallback);
  } else {
    copyWithFallback();
  }
}

// Listen for typing and pasting
textInput.addEventListener("input", updateCounts);

// Connect the buttons
clearButton.addEventListener("click", clearText);
copyButton.addEventListener("click", copyText);

// Show the starting numbers when the page loads
updateCounts();
