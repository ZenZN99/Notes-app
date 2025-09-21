const noteList = document.getElementById("noteList");
const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const saveNoteBtn = document.getElementById("saveNoteBtn");
const newNoteBtn = document.getElementById("newNoteBtn");
const noteForm = document.getElementById("noteForm");
const noteDisplay = document.getElementById("noteDisplay");
const displayTitle = document.getElementById("displayTitle");
const displayContent = document.getElementById("displayContent");
const deleteALlBtn = document.getElementById("deleteALlBtn");
const editBtn = document.getElementById("editBtn");
const deleteBtn = document.getElementById("deleteBtn");
const noteActions = document.querySelector(".note-actions");

let notes = JSON.parse(localStorage.getItem("notes")) || [];
let currentIndex = null;

function renderNotes() {
  noteList.innerHTML = "";
  deleteALlBtn.style.display = notes.length ? "block" : "none";
  notes.map((note, index) => {
    const noteDiv = document.createElement("div");
    noteDiv.classList.add("note-item");
    noteDiv.textContent = note.title;
    noteDiv.onclick = () => showNote(index);
    noteList.appendChild(noteDiv);
  });
}

function showNote(index) {
  currentIndex = index;
  const note = notes[index];
  displayTitle.textContent = note.title;
  displayContent.textContent = note.content;
  noteActions.style.display = "flex";
  noteDisplay.classList.remove("hidden");
  noteForm.style.display = "none";
}

newNoteBtn.onclick = () => {
  noteForm.style.display = "block";
  noteTitle.value = "";
  noteContent.value = "";
  noteActions.style.display = "none";
  noteDisplay.classList.add("hidden");
  currentIndex = null;
};

saveNoteBtn.onclick = () => {
  const title = noteTitle.value.trim();
  const content = noteContent.value.trim();
  if (!title || !content) return alert("Title & Content required");
  if (currentIndex !== null && noteForm.style.display === "block") {
    notes[currentIndex] = { title, content };
  } else {
    notes.push({ title, content });
  }
  localStorage.setItem("notes", JSON.stringify(notes));
  noteForm.style.display = "none";
  noteDisplay.classList.add("hidden");
  renderNotes();
};

editBtn.onclick = () => {
  if (currentIndex === null) return;
  noteForm.style.display = "block";
  noteTitle.value = notes[currentIndex].title;
  noteContent.value = notes[currentIndex].content;
  noteDisplay.classList.add("hidden");
  noteActions.style.display = "none";
};

deleteBtn.onclick = () => {
  if (currentIndex === null) return;
  if (confirm("Are you sure to delete this note?")) {
    notes.splice(currentIndex, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    noteDisplay.classList.add("hidden");
    noteActions.style.display = "none";
    renderNotes();
  }
};

deleteALlBtn.onclick = () => {
  if (!notes.length) return;
  if (confirm("Delete All notes?")) {
    notes = [];
    localStorage.setItem("notes", JSON.stringify(notes));
    noteDisplay.classList.add("hidden");
    noteActions.style.display = "none";
    renderNotes();
  }
};

renderNotes();
