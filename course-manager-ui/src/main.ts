import 'bootstrap/dist/css/bootstrap.min.css';
import { getCourses } from './api';

const app = document.querySelector<HTMLDivElement>('#app')!;

async function render() {
  try {
    const courses = await getCourses();
    app.innerHTML = `
      <div class="container py-4">
        <h1 class="mb-3">Course Manager</h1>
        <table class="table table-striped">
          <thead><tr><th>Title</th><th>Credits</th><th>Students</th></tr></thead>
          <tbody>
            ${courses.map(c => `<tr><td>${c.title}</td><td>${c.credits}</td><td>${c.studentCount}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  } catch (e) {
    app.innerHTML = `<div class="container py-4"><div class="alert alert-danger">Could not load courses.</div></div>`;
  }
}

render();