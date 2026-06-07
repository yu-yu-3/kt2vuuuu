import { defineStore } from "pinia";
import { computed, ref } from "vue";

export const useNotesStore = defineStore('notes', () => {
    const notes = ref<string[]>([])

    function addNote(note: string) {
        notes.value.push(note)
    }

    function deleteNote(note: string) {
        notes.value = notes.value.filter(item => item !== note)
    }

    const notesCount = computed(() => notes.value.length)

    return { notes, addNote, deleteNote, notesCount }
})