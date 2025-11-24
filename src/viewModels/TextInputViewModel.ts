import { makeAutoObservable } from "mobx";
export class TextInputViewModel {
  value: string = "";

  constructor() {
    makeAutoObservable(this);
  }
  setValue(newValue: string) {
    this.value = newValue;
  }
}