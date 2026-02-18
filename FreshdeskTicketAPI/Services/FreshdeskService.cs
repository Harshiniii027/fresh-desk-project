using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using FreshdeskTicketAPI.Models;

namespace FreshdeskTicketAPI.Services
{
    public class FreshdeskService
    {
        private readonly HttpClient _httpClient;
        private readonly string _domain;
        private readonly string _apiKey;

        private readonly JsonSerializerOptions _jsonOptions = new JsonSerializerOptions
        {
            PropertyNamingPolicy = JsonNamingPolicy.CamelCase
        };

        public FreshdeskService(HttpClient httpClient, IConfiguration config)
        {
            _httpClient = httpClient;
            _domain = config["Freshdesk:Domain"];
            _apiKey = config["Freshdesk:ApiKey"];

            var byteArray = Encoding.ASCII.GetBytes($"{_apiKey}:X");
            _httpClient.DefaultRequestHeaders.Authorization =
                new AuthenticationHeaderValue("Basic",
                Convert.ToBase64String(byteArray));
        }

        public async Task<string> CreateTicket(Ticket ticket)
        {
            var json = JsonSerializer.Serialize(ticket, _jsonOptions);
            var content = new StringContent(json, Encoding.UTF8, "application/json");

            var response = await _httpClient.PostAsync($"{_domain}/api/v2/tickets", content);
            return await response.Content.ReadAsStringAsync();
        }

        public async Task<object> GetTickets()
        {
            var response = await _httpClient.GetAsync($"{_domain}/api/v2/tickets");
            var content = await response.Content.ReadAsStringAsync();
            return JsonSerializer.Deserialize<object>(content);
        }


        public async Task<HttpResponseMessage> UpdateTicket(int id, UpdateTicketDTO ticket)
        {
            var json = JsonSerializer.Serialize(ticket, _jsonOptions);
            var content = new StringContent(json, Encoding.UTF8, "application/json");

            var response = await _httpClient.PutAsync($"{_domain}/api/v2/tickets/{id}", content);
            return response;
        }

        public async Task<string> DeleteTicket(int id)
        {
            var response = await _httpClient.DeleteAsync($"{_domain}/api/v2/tickets/{id}");
            return await response.Content.ReadAsStringAsync();
        }
    }
}
