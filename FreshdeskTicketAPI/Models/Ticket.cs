namespace FreshdeskTicketAPI.Models
{
    public class Ticket
    {
        public string Email { get; set; } 
        public string Subject { get; set; }
        public string Description { get; set; }
        public int Priority { get; set; }
        public int Status { get; set; }
    }

}
