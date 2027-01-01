import 'bootstrap/dist/css/bootstrap.min.css';
import { getCourses, createCourse, deleteCourse } from './api';
import { initStudents } from './Students';

const app = document.querySelector<HTMLDivElement>('#app')!;

app.innerHTML = `
  <div class="container py-4">
    <h1 class="mb-3">Course Manager</h1>
    <div id="message"></div>

    <h2 class="mb-3">Courses</h2>
    <form id="course-form" class="row g-2 mb-4">
      <div class="col-md-6"><input id="title" class="form-control" placeholder="Title" required maxlength="100"></div>
      <div class="col-md-3"><input id="credits" type="number" class="form-control" placeholder="Credits" min="1" max="60" required></div>
      <div class="col-md-3"><button class="btn btn-primary w-100">Add course</button></div>
    </form>
    <table class="table table-striped">
      <thead><tr><th>Title</th><th>Credits</th><th>Students</th><th></th></tr></thead>
      <tbody id="rows"></tbody>
    </table>

    <h2 class="mt-5 mb-3">Students</h2>
    <div id="students"></div>
  </div>`;

const rows = document.querySelector<HTMLTableSectionElement>('#rows')!;
const message = document.querySelector<HTMLDivElement>('#message')!;

function showMessage(text: string, type: 'success' | 'danger') {
  message.innerHTML = '';
  const div = document.createElement('div');
  div.className = `alert alert-${type}`;
  div.textContent = text;
  message.append(div);
}

const refreshStudents = initStudents(
  document.querySelector<HTMLDivElement>('#students')!,
  showMessage,
  () => load()
);

async function load() {
  try {
    const courses = await getCourses();
    rows.innerHTML = '';
    for (const c of courses) {
      const tr = document.createElement('tr');
      for (const value of [c.title, String(c.credits), String(c.studentCount)]) {
        const td = document.createElement('td');
        td.textContent = value;
        tr.append(td);
      }
      const actions = document.createElement('td');
      const btn = document.createElement('button');
      btn.className = 'btn btn-sm btn-outline-danger';
      btn.textContent = 'Delete';
      btn.addEventListener('click', async () => {
        try {
          await deleteCourse(c.id);
          showMessage('Course deleted.', 'success');
          await load();
          await refreshStudents();
        } catch (e) {
          showMessage((e as Error).message, 'danger');
        }
      });
      actions.append(btn);
      tr.append(actions);
      rows.append(tr);
    }
  } catch (e) {
    showMessage('Could not load courses.', 'danger');
  }
}

document.querySelector<HTMLFormElement>('#course-form')!.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const title = document.querySelector<HTMLInputElement>('#title')!.value;
  const credits = Number(document.querySelector<HTMLInputElement>('#credits')!.value);
  try {
    await createCourse({ title, credits });
    (ev.target as HTMLFormElement).reset();
    showMessage('Course added.', 'success');
    await load();
    await refreshStudents();
  } catch (e) {
    showMessage((e as Error).message, 'danger');
  }
});

load();
refreshStudents();