import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-tree-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tree-view.component.html',
  styleUrl: './tree-view.component.scss'
})
export class TreeViewComponent {


  tree: any = {
    "a": ["b", "c"],
    "b": ["d", "e"],
    "c": ["f", "g"],
    "e": ["h", "i"],
    "f": ["j", "k"]
  };

  root:string = '';

  constructor(){
this.root =this.findRoot();
  }

  findRoot(): string{
    const allChildren = new Set(
      Object.values(this.tree).flat()
    );

    const rootKey = Object.keys(this.tree). find(key => !allChildren.has(key));

    return rootKey ?? '';
  }

  getChildren(node: string): string[]{
    return this.tree[node] || [];
  }
}
