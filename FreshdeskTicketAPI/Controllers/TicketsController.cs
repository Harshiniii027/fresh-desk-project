using Microsoft.AspNetCore.Mvc;
using FreshdeskTicketAPI.Services;
using FreshdeskTicketAPI.Models;
using System.Text.Json;

namespace FreshdeskTicketAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TicketsController : ControllerBase
    {
        private readonly FreshdeskService _freshdeskService;

        public TicketsController(FreshdeskService freshdeskService)
        {
            _freshdeskService = freshdeskService;
        }

        [HttpGet]
        public async Task<IActionResult> GetTickets()
        {
            var result = await _freshdeskService.GetTickets();
            return Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> CreateTicket([FromBody] Ticket ticket)
        {
            var result = await _freshdeskService.CreateTicket(ticket);
            return Content(result, "application/json");
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateTicket(int id, [FromBody] UpdateTicketDTO ticket)
        {
            if (ticket == null)
                return BadRequest("Ticket is null");

            var response = await _freshdeskService.UpdateTicket(id, ticket);
            var content = await response.Content.ReadAsStringAsync();

            // Return proper JSON
            return Content(content, "application/json");
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTicket(int id)
        {
            var result = await _freshdeskService.DeleteTicket(id);
            return Content(result, "application/json");
        }
    }
}
