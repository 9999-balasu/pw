const noteInput = document.getElementById("noteInput");
const addNoteBtn = document.getElementById("addNote");
const notesList = document.getElementById("notesList");

// Load saved notes
let notes = JSON.parse(localStorage.getItem("notes")) || [];
renderNotes();

addNoteBtn.addEventListener("click", () => {
  const note = noteInput.value.trim();
  if (note) {
    notes.push(note);
    localStorage.setItem("notes", JSON.stringify(notes));
    noteInput.value = "";
    renderNotes();
  }
});

function renderNotes() {
  notesList.innerHTML = "";
  notes.forEach((note, index) => {
    const li = document.createElement("li");
    li.textContent = note;
    li.onclick = () => {
      notes.splice(index, 1);
      localStorage.setItem("notes", JSON.stringify(notes));
      renderNotes();
    };
    notesList.appendChild(li);
  });
}

// Register service worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js")
    .then(() => console.log("✅ Service Worker Registered"))
    .catch(err => console.log("SW registration failed:", err));
}
