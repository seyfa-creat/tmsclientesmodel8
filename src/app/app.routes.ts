import { Routes } from '@angular/router';

export const routes: Routes = [
  {

    path: 'courses/:id',
    loadComponent: () => import('./features/course-detail/course-detail')
      .then(m => m.CourseDetailComponent)
  },
  {
    path: 'enroll',
    loadComponent: () => import('./features/enrollment-form/enrollment-form')
      .then(m => m.EnrollmentFormComponent)
  },
  {
    path: "dashboard",
    loadComponent: () =>
      import("./features/student-dashboard/student-dashboard.component").then(
        (m) => m.StudentDashboardComponent,
      ),
  },
  { path: "", redirectTo: "dashboard", pathMatch: "full" }

];
