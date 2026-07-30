import { Component, input, effect } from '@angular/core';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [],
  templateUrl: './course-detail.html',
  styleUrl: './course-detail.scss',
})
export class CourseDetailComponent {
  id = input.required<string>();

constructor() {
  effect(() => {
    console.log(this.id());
  });
}
}
