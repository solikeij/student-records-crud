// Shared helper: every frontend module calls the backend through this. 

const API_URL = "api/"; 
async function apiRequest(endpoint, method = "GET", data = null) {  
 const options = { method, headers: { "Content-Type": "application/json" } };  
    if (data) options.body = JSON.stringify(data); 
 const response = await fetch(API_URL + endpoint, options); 
 return response.json(); 
}