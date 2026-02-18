import { Component } from '@angular/core';
import { TicketService } from 'src/app/services/ticket.service';

@Component({
  selector: 'app-ticket',
  templateUrl: './ticket.component.html',
  styleUrls: ['./ticket.component.css']
})



export class TicketComponent {

  tickets: any[] = [];
  isEditMode = false;
  selectedTicketId!: number;

  ticket = {
    subject: '',
    description: '',
    email: '',
    priority: 1,
    status: 2
  };

  constructor(private ts: TicketService) { }

  submitTicket() {

    // if (this.isEditMode) {
    //   const updatePayload = {
    //     subject: this.ticket.subject,
    //     description: this.ticket.description,
    //     priority: Number(this.ticket.priority),
    //     status: Number(this.ticket.status)
    //   };

    //   this.ts.updateTicket(this.selectedTicketId, updatePayload).subscribe({
    //     next: () => {
    //       alert('Ticket Updated Successfully');
    //       this.resetForm();
    //       this.viewTickets();
    //     },
    //     error: err => {
    //       console.error('Update error:', err);
    //     }
    //   });


      if (this.isEditMode) {

  const updatePayload = {
    subject: this.ticket.subject?.trim() || "",
    description: this.ticket.description?.trim() || "",
    priority: this.ticket.priority ? Number(this.ticket.priority) : 1,
    status: this.ticket.status ? Number(this.ticket.status) : 2
  };

  console.log("Sending Update:", updatePayload);

  this.ts.updateTicket(this.selectedTicketId, updatePayload).subscribe({
    next: (res) => {
      console.log("Backend Response:", res);
      alert('Ticket Updated Successfully');
      this.resetForm();
      this.viewTickets();
    },
    error: err => {
      console.log("ERROR STATUS:", err.status);
      console.log("ERROR BODY:", err.error);
    }
  });
}
    

     else {
      const createPayload = {
        subject: this.ticket.subject,
        description: this.ticket.description,
        email: this.ticket.email,
        priority: Number(this.ticket.priority),
        status: Number(this.ticket.status) 
      };

      this.ts.createTicket(createPayload).subscribe({
        next: () => {
          alert('Ticket Created Successfully');
          this.resetForm();
          this.viewTickets();
        },
        error: err => {
          console.error('Status:', err.status);
          console.error('Freshdesk error:', err.error);
        }

      });
    }


  //   if (this.isEditMode) {

  // const updatePayload = {
  //   subject: this.ticket.subject?.trim() || "",
  //   description: this.ticket.description?.trim() || "",
  //   priority: this.ticket.priority ? Number(this.ticket.priority) : 1,
  //   status: this.ticket.status ? Number(this.ticket.status) : 2
  // };

  // console.log("Sending Update:", updatePayload);

  // this.ts.updateTicket(this.selectedTicketId, updatePayload).subscribe({
  //   next: (res) => {
  //     console.log("Backend Response:", res);
  //     alert('Ticket Updated Successfully');
  //     this.resetForm();
  //     this.viewTickets();
  //   },
  //   error: err => {
  //     console.log("ERROR STATUS:", err.status);
  //     console.log("ERROR BODY:", err.error);
  //   }
  // });
// }

  }

  viewTickets() {
    this.ts.getTickets().subscribe({
      next: data => this.tickets = data
    });
  }

  // editTicket(t: any) {
  //   this.isEditMode = true;
  //   this.selectedTicketId = t.id;

  //   this.ticket = {
  //     subject: t.subject,
  //     description: t.description,
  //     email: '',
  //     priority: t.priority,
  //     status: t.status
  //   };
  // }

  editTicket(t: any) {
  this.isEditMode = true;
  this.selectedTicketId = t.id;

  this.ticket.subject = t.subject ?? "";
  this.ticket.description = t.description ?? "";
  this.ticket.email = "";
  this.ticket.priority = Number(t.priority) || 1;
  this.ticket.status = Number(t.status) || 2;

  console.log("Editing Ticket:", this.ticket);
}



  deleteTicket(id: number) {
    this.ts.deleteTicket(id).subscribe(() => this.viewTickets());
  }

  resetForm() {
    this.ticket = {
      subject: '',
      description: '',
      email: '',
      priority: 1,
      status: 2
    };
    this.isEditMode = false;
  }
}
