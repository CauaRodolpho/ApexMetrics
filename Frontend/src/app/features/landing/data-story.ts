import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-data-story',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './data-story.html',
  styleUrl: './data-story.css',
})
export class DataStory {
  readonly repositoryUrl = input.required<string>();
}
