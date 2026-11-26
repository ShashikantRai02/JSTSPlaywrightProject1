function wrapResponse<K>(
  statusCode: number,
  data: K,
): {
  statusCode: number;
  data: K;
} {
  return {
    statusCode: statusCode,
    data: data,
  };
}
let userResp = wrapResponse<string>(200, "admin");
console.log(userResp);
let flagResp = wrapResponse<boolean>(200, true);
console.log(flagResp);
/* 

{ statusCode: 200, data: 'admin' }
{ statusCode: 200, data: true }
*/
