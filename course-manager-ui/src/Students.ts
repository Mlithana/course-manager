import { getCourses, getStudents, createStudent, deleteStudent } from './api';

type Notify = (text: string, type: 'success' | 'danger') => void;

export function initStudents(
  container: HTMLElement,
  notify: Notify,
  onChange: () => Promise<void>
): () => Promise<void> {
  container.innerHTML = `
    <form id="student-form" class="row g-2 mb-4">
      <div class="col-md-3"><input id="firstName" class="form-control" placeholder="First name" required maxlength="50"></div>
      <div class="col-md-3"><input id="lastName" class="form-control" placeholder="Last name" required maxlength="50"></div>
      <div class="col-md-3"><input id="email" type="email" class="form-control" placeholder="Email" required></div>
      <div class="col-md-2"><select id="courseId" class="form-select" required></select></div>
      <div class="col-md-1"><button class="btn btn-primary w-100">Add</button></div>
    </form>
    <table class="table table-striped">
      <thead><tr><th>Name</th><th>Email</th><th>Course</th><th></th></tr></thead>
      <tbody id="student-rows"></tbody>
    </table>`;

  const form = container.querySelector<HTMLFormElement>('#student-form')!;
  const select = container.querySelector<HTMLSelectElement>('#courseId')!;
  const rows = container.querySelector<HTMLTableSectionElement>('#student-rows')!;

  async function loadCourseOptions() {
    const courses = await getCourses();
    select.innerHTML = '';
    for (const c of courses) {
      const option = document.createElement('option');
      option.value = String(c.id);
      option.textContent = c.title;
      select.append(option);
    }
  }

  async function loadStudents() {
    const students = await getStudents();
    rows.innerHTML = '';
    for (const s of students) {
      const tr = document.createElement('tr');
      const values = [`${s.firstName} ${s.lastName}`, s.email, s.courseTitle ?? ''];
      for (const value of values) {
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
          await deleteStudent(s.id);
          notify('Student deleted.', 'success');
          await refresh();
          await onChange();
        } catch (e) {
          notify((e as Error).message, 'danger');
        }
      });
      actions.append(btn);
      tr.append(actions);
      rows.append(tr);
    }
  }

  async function refresh() {
    try {
      await loadCourseOptions();
      await loadStudents();
    } catch (e) {
      notify('Could not load students.', 'danger');
    }
  }

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const value = (id: string) => container.querySelector<HTMLInputElement>(`#${id}`)!.value;
    try {
      await createStudent({
        firstName: value('firstName'),
        lastName: value('lastName'),
        email: value('email'),
        courseId: Number(select.value),
      });
      form.reset();
      notify('Student added.', 'success');
      await refresh();
      await onChange();
    } catch (e) {
      notify((e as Error).message, 'danger');
    }
  });

  return refresh;
}