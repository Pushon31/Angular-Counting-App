import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'CounterApp';

  count =0;

  handleIncrement(){
    this.count = this.count+1;

  }
  handleDecrement(){
    this.count = this.count-1;

  }
  handleReset(){
    this.count=0;

  }
}
