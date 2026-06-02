import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Papa } from 'ngx-papaparse';

@Injectable({
  providedIn: 'root'
})
export class GoogleSheetService {
  // Replace with your copied spreadsheet ID
  private sheetId = '2PACX-1vT5LGOyDweo2LY4E8Jro8nrSsRW0sfFDcvnBflGDGH19TrXctQ0aaM1Iae3git1oHBW3LJj7SIYQzjB'; 
  private csvUrl = `https://docs.google.com/spreadsheets/d/e/2PACX-1vT5LGOyDweo2LY4E8Jro8nrSsRW0sfFDcvnBflGDGH19TrXctQ0aaM1Iae3git1oHBW3LJj7SIYQzjB/pub?gid=0&single=true&output=csv`;

  constructor(private http: HttpClient, private papa: Papa) {}

  public readSheetData(): Observable<any[]> {
    return this.http.get(this.csvUrl, { responseType: 'text' }).pipe(
      map(csvText => {
        const parsedData = this.papa.parse(csvText, {
          header: true, // Converts the first row into JSON keys
          skipEmptyLines: true
        });
        return parsedData.data;
      })
    );
  }
}