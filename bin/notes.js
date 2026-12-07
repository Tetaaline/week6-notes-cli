#!/usr/bin/env node
import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import chalk from "chalk"

// Saved next to this script, so it works from any folder
const NOTES_FILE = path.join(import.meta.dirname, "notes.json")

async function loadJSON(file, fallback) {
  try {
    const text = await readFile(file, "utf8")
    return JSON.parse(text)
  } catch (error) {
    // No file yet just means no notes yet
    if (error.code === "ENOENT") return fallback
    throw error
  }
}

async function saveNotes(notes) {
  await writeFile(NOTES_FILE, JSON.stringify(notes, null, 2))
}

async function addNote(text) {
  if (!text) {
    console.error(chalk.red("Please write the note."))
    console.log(chalk.dim('Example: notes add "Buy airtime"'))
    process.exit(1)
  }
  const notes = await loadJSON(NOTES_FILE, [])
  await saveNotes([...notes, text])
  console.log(chalk.green(`Added: ${text}`))
}

async function listNotes() {
  const notes = await loadJSON(NOTES_FILE, [])
  if (notes.length === 0) {
    console.log(chalk.dim('No notes yet. Add one with: notes add "Buy airtime"'))
    return
  }
  notes.forEach((note, index) => console.log(`${index + 1}. ${note}`))
}

async function removeNote(number) {
  const notes = await loadJSON(NOTES_FILE, [])
  const index = Number(number) - 1
  if (!Number.isInteger(index) || index < 0 || index >= notes.length) {
    console.error(chalk.red(`There is no note number ${number}.`))
    console.log(chalk.dim("See the numbers with: notes list"))
    process.exit(1)
  }
  await saveNotes(notes.filter((note, i) => i !== index))
  console.log(chalk.green(`Removed: ${notes[index]}`))
}

async function clearNotes() {
  await saveNotes([])
  console.log(chalk.green("All notes cleared."))
}

function showHelp() {
  console.log(
    chalk.dim(`Usage:
  notes add "Buy airtime"   add a note
  notes list                show all notes
  notes remove 2            remove note number 2
  notes clear               remove all notes`),
  )
}

const [command, ...rest] = process.argv.slice(2)

if (command === "add") {
  await addNote(rest.join(" "))
} else if (command === "list") {
  await listNotes()
} else if (command === "remove") {
  await removeNote(rest[0])
} else if (command === "clear") {
  await clearNotes()
} else {
  console.error(chalk.red(`Unknown command: ${command || "(none)"}`))
  showHelp()
  process.exit(1)
}
