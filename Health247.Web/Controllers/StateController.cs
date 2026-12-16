using System.Text.Json;
using System.Text.Json.Nodes;
using Core.Database;
using Health247.Web.Extensions;
using Core.Database.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace Health247.Web.Controllers;

[ApiController, Authorize, Route("api/state")]
public class StateController(StateService state, UserManager<User> users) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> Get() =>
        Content((await state.LoadAsync(users.GetUserId(User)!))?.ToJsonString() ?? "null", "application/json");

    [HttpPut]
    public async Task<IActionResult> Put([FromBody] JsonElement body)
    {
        var json = body.GetRawText();
        if (json.Length > 4_000_000) return BadRequest("Dữ liệu quá lớn.");
        await state.SaveAsync(users.GetUserId(User)!, JsonNode.Parse(json)!);
        return NoContent();
    }

    [HttpDelete]
    public async Task<IActionResult> Delete()
    {
        await state.ClearAsync(users.GetUserId(User)!);
        return NoContent();
    }
}
