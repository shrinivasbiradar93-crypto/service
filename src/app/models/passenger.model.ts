
export interface Ipassenger {
  id: number;
  fullname: string;
  checkedIn: boolean;
  checkInDate: number | null;
  children: IChildren[] | null;
}

export interface IChildren {
  name: string;
  age: number;
}
