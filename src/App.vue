<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { api, type Todo } from './api'

const todos = ref<Todo[]>([])
const title = ref('')
const editing = ref<number | null>(null)
const draft = ref('')
const error = ref('')
const loading = ref(true)
const busy = ref(false)
const filter = ref<'all' | 'active' | 'done'>('all')
const filters = { all: 'ทั้งหมด', active: 'ยังไม่เสร็จ', done: 'เสร็จแล้ว' } as const

const shown = computed(() =>
  todos.value.filter((t) => filter.value === 'all' || t.completed === (filter.value === 'done')),
)
const left = computed(() => todos.value.filter((t) => !t.completed).length)

async function run(action: () => Promise<void>) {
  busy.value = true
  error.value = ''
  try {
    await action()
  } catch {
    error.value = 'ทำรายการไม่สำเร็จ ตรวจสอบว่า API ทำงานอยู่ แล้วลองอีกครั้ง'
  } finally {
    busy.value = false
  }
}
const replace = (todo: Todo) => (todos.value = todos.value.map((t) => (t.id === todo.id ? todo : t)))

const add = () =>
  run(async () => {
    if (!title.value.trim()) return
    todos.value.unshift(await api.create(title.value.trim()))
    title.value = ''
    filter.value = 'all'
  })
const toggle = (t: Todo) => run(async () => void replace(await api.update(t.id, { completed: !t.completed })))
const remove = (t: Todo) =>
  run(async () => {
    await api.remove(t.id)
    todos.value = todos.value.filter((x) => x.id !== t.id)
  })
function edit(t: Todo) {
  editing.value = t.id
  draft.value = t.title
}
const save = (t: Todo) =>
  run(async () => {
    if (!draft.value.trim()) return
    replace(await api.update(t.id, { title: draft.value.trim() }))
    editing.value = null
  })

onMounted(async () => {
  await run(async () => void (todos.value = await api.list()))
  loading.value = false
})
</script>

<template>
  <main>
    <header>
      <h1>สิ่งที่ต้องทำ</h1>
      <p>เหลืออีก {{ left }} จาก {{ todos.length }} รายการ</p>
    </header>

    <form class="add" @submit.prevent="add">
      <input v-model="title" maxlength="255" placeholder="จะทำอะไรต่อ?" aria-label="รายการใหม่" />
      <button class="primary" :disabled="busy || !title.trim()">เพิ่ม</button>
    </form>

    <nav>
      <button v-for="(label, key) in filters" :key="key" :class="{ on: filter === key }" @click="filter = key">
        {{ label }}
      </button>
    </nav>

    <p v-if="error" class="error" role="alert">{{ error }}</p>
    <p v-if="loading" class="empty">กำลังโหลด…</p>
    <p v-else-if="!shown.length && !error" class="empty">ไม่มีรายการในมุมมองนี้</p>

    <ul>
      <li v-for="t in shown" :key="t.id" :class="{ done: t.completed }">
        <input type="checkbox" :checked="t.completed" :disabled="busy" :aria-label="t.title" @click.prevent="toggle(t)" />
        <form v-if="editing === t.id" @submit.prevent="save(t)">
          <input v-model="draft" maxlength="255" aria-label="แก้ไขรายการ" @keyup.esc="editing = null" />
          <button :disabled="busy">บันทึก</button>
        </form>
        <template v-else>
          <span><mark>{{ t.title }}</mark></span>
          <button :disabled="busy" @click="edit(t)">แก้ไข</button>
          <button class="del" :disabled="busy" @click="remove(t)">ลบ</button>
        </template>
      </li>
    </ul>
  </main>
</template>

<style>
:root { --ink: #172a46; --paper: #fff; --bg: #dfe9e4; --line: #c5d3e0; --marker: #ffe45c; --red: #b3263e; }
* { box-sizing: border-box; }
body { margin: 0; background: var(--bg); color: var(--ink); font: 16px/1.6 'IBM Plex Sans Thai', sans-serif; }
main { max-width: 620px; margin: 48px auto; background: var(--paper); padding: 32px; border-top: 10px solid var(--ink); }
h1 { margin: 0; font-size: clamp(2rem, 8vw, 3rem); line-height: 1.3; }
header p { margin: 0 0 24px; }
input, button { font: inherit; color: inherit; }
input:not([type='checkbox']) { flex: 1; min-width: 0; padding: 10px 12px; border: 2px solid var(--ink); }
button { min-height: 44px; padding: 6px 12px; background: none; border: 0; cursor: pointer; }
button:disabled { opacity: 0.45; cursor: default; }
:focus-visible { outline: 3px solid #2f6fed; outline-offset: 2px; }
.add, li form { display: flex; gap: 8px; flex: 1; }
.primary { background: var(--ink); color: #fff; padding: 6px 24px; }
nav { display: flex; gap: 4px; margin: 16px 0 8px; }
nav .on { font-weight: 700; box-shadow: inset 0 -3px var(--ink); }
ul { list-style: none; margin: 0; padding: 0; }
li { display: flex; align-items: center; gap: 10px; min-height: 60px; border-bottom: 1px solid var(--line); }
input[type='checkbox'] { width: 22px; height: 22px; flex: none; accent-color: var(--ink); }
li span { flex: 1; min-width: 0; overflow-wrap: anywhere; }
mark { color: inherit; background: linear-gradient(var(--marker), var(--marker)) no-repeat left center / 0 80%; transition: background-size 0.3s; }
.done mark { background-size: 100% 80%; text-decoration: line-through; }
.del, .error { color: var(--red); }
.empty { text-align: center; padding: 24px 0; }
@media (max-width: 660px) { main { margin: 0; min-height: 100vh; padding: 20px 16px; } }
@media (prefers-reduced-motion: reduce) { mark { transition: none; } }
</style>
