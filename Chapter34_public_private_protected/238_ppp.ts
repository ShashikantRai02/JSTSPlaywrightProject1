class APIClient {
  public baseURL: string;
  private apiKey: string;
  protected timeout: number;
  constructor(baseURL: string, apiKey: string, timeout: number) {
    this.baseURL = baseURL;
    this.apiKey = apiKey;
    this.timeout = timeout;
  }
  private getAuthHeader(): string {
    return "Bearer" + this.apiKey;
  }
  public sendRequest(path: string): void {
    console.log("GET:" + this.baseURL + path);
    console.log("A:" + this.getAuthHeader());
    console.log("Timeout:" + this.timeout + "ms");
  }
}
class userAPIClient extends APIClient {
  getUsers(): void {
    console.log("Fetching users(timeout:" + this.timeout + " ms)");
    console.log("URL:", +this.baseURL + "/users");
  }
}
let client = new APIClient("https://api.staging.com", "key_secret_123", 500);
console.log("Base URL:", client.baseURL);
client.sendRequest("/health");
/* 

Base URL: https://api.staging.com
GET:https://api.staging.com/health
A:Bearerkey_secret_123
Timeout:500ms
*/
