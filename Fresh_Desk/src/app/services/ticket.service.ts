import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TicketService {

  private baseUrl = 'http://localhost:5219/api/tickets';

  constructor(private http: HttpClient) {}

  getTickets() {
    return this.http.get<any[]>(this.baseUrl);
  }

  createTicket(ticket: any) {
    return this.http.post(this.baseUrl, ticket);
  }

  updateTicket(id: number, data: any) {
    return this.http.put(`${this.baseUrl}/${id}`, data);
  }

  deleteTicket(id: number) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}


























































































// import { HttpClient, HttpHeaders } from '@angular/common/http';
// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class TicketService {

//   private baseUrl = 'https://sakshijaiswalhcl.freshdesk.com/api/v2';

//   private headers = new HttpHeaders({
//     Authorization: 'Basic ' + btoa('nYbAqL3oX_XPrrkSdzev:X'),
//     'Content-Type': 'application/json'
//   });

//   constructor(private http: HttpClient) {}

//   getTickets() {
//     return this.http.get<any[]>(
//       `${this.baseUrl}/tickets`,
//       { headers: this.headers }
//     );
//   }

//   createTicket(ticket: any) {
//     return this.http.post(
//       `${this.baseUrl}/tickets`,
//        ticket ,            
//       { headers: this.headers }
//     );
//   }

//   updateTicket(id: number, data: any) {
//     return this.http.put(
//       `${this.baseUrl}/tickets/${id}`,
//       data,
//       { headers: this.headers }
//     );
//   }

//   deleteTicket(id: number) {
//     return this.http.delete(
//       `${this.baseUrl}/tickets/${id}`,
//       { headers: this.headers }
//     );
//   }
// }



