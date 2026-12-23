import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Ipassenger } from 'src/app/models/passenger.model';


@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
  @Input() passenger!: Ipassenger;

  @Output() updatePassenger = new EventEmitter<Ipassenger>();

  @Output() removePassenger = new EventEmitter<number>();

  isEditMode: boolean = false;

  editName: string = '';

  
  onEdit(): void {
    this.editName = this.passenger.fullname;
    this.isEditMode = true;
  }


  onDone(): void {

    if (!this.editName.trim()) {
      return;
    }

    const updatedPassenger: Ipassenger = {
      ...this.passenger,
      fullname: this.editName.trim()
    };

    this.updatePassenger.emit(updatedPassenger);

    this.isEditMode = false;
  }

  
  onRemove(): void {
    this.removePassenger.emit(this.passenger.id);
  }


}
