import { Component, OnInit } from '@angular/core';
import { Ipassenger } from 'src/app/models/passenger.model';
import { PassengerService } from 'src/app/services/passenger-service.service';

@Component({
  selector: 'app-passenger',
  templateUrl: './passenger.component.html',
  styleUrls: ['./passenger.component.scss']
})
export class PassengerComponent implements OnInit {

  passengerArray: Array<Ipassenger> = [];

  constructor(
    private passengerService: PassengerService ) { }

  ngOnInit(): void {
    this.getAllPassengers();
  }

  getAllPassengers(): void {
    this.passengerArray = this.passengerService.getAllPassengers();
  }

  get totalCheckIn(): number {
    return this.passengerArray.filter(
      passenger => passenger.checkedIn
    ).length;
  }

  onUpdatePassenger(updatedPassenger: Ipassenger): void {

    this.passengerService.updatePassenger(updatedPassenger);
    this.getAllPassengers();
  }

  onRemovePassenger(id: number): void {

    this.passengerService.removePassenger(id);
    this.getAllPassengers();
  }

  trackById(index: number, passenger: Ipassenger): number {
    return passenger.id;
  }

}
