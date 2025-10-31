import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TreeViewComponent } from '../components/tree-view/tree-view.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TreeViewComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'tree-hierarchy-app';
}
