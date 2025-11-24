import { makeAutoObservable, runInAction } from "mobx";
import { getCountryByName, CountryInfo } from "../api/apiService"; 

export class AutocompleteViewModel {
  value: string = "";
  suggestions: CountryInfo[] = [];
  isLoading: boolean = false;
  maxSuggestions: number;

  constructor(maxSuggestions: number) {
    this.maxSuggestions = maxSuggestions;
    makeAutoObservable(this);
  }

  setValue(text: string) {
    this.value = text;
    this.fetchSuggestions(text);
  }

  selectSuggestion(country: CountryInfo) {
    this.value = country.name;
    this.suggestions = []; 
  }

  async fetchSuggestions(searchText: string) {
    if (!searchText) {
      this.suggestions = [];
      return;
    }

    this.isLoading = true;

    try {
      const result = await getCountryByName(searchText);
      if (this.value !== searchText) {
        return; 
      }

      runInAction(() => {
        this.suggestions = result.slice(0, this.maxSuggestions);
        this.isLoading = false;
      });
    } catch (e) {
      runInAction(() => {
        this.suggestions = [];
        this.isLoading = false;
      });
    }
  }
}