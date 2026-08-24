let myHttp = require("http");


let timestamp = new Date().toLocaleString();
let formattedTimestamp = "[" + timestamp + "]";

let myServer = myHttp.createServer(

  function (myRequest, myResponse) {
    let myResponseToggle ;

    if (myRequest.url == "/login") {
      console.log("Endpoint: " + myRequest.url);
      myResponseToggle = "Welcome! You have logged in at " + timestamp;
    } else if (myRequest.url == "/logout") {
      console.log("Endpoint: " + myRequest.url);
      myResponseToggle = "Goodbye! You have logged out at " + timestamp;
    } else if (myRequest) {
      console.log('Not a valid endpoint: ' + myRequest.url);
      myResponseToggle = "is not a valid endpoint.";
    }
    
    let myResponseAction = '"' + myRequest.url + '" ' + myResponseToggle;

    myResponse.writeHead(200, {
      "Content-Type": "text/plain",
    });
    myResponse.end(myResponseAction + "\n");
  },
);

myServer.listen(8080, "127.0.0.1");