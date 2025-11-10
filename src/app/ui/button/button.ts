import { Component } from '@angular/core';
import { MATERIAL_IMPORTS } from '../ui-module';


@Component({
  selector: 'app-button',
  imports: [...MATERIAL_IMPORTS],
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class Button {

}
