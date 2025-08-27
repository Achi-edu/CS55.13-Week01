let myHttp = require("http");


let timestamp = new Date().toLocaleString();
let formattedTimestamp = "[" + timestamp + "]";
function debug(message) {
    return "[DEBUG]:" + formattedTimestamp + " " + message;
}

let myServer = myHttp.createServer(

  function (myRequest, myResponse) {
    let myResponseToggle ;

    if (myRequest.url == "/login") {
        console.log(debug("Endpoint: " + myRequest.url));
      myResponseToggle = "is valid. Welcome!";
    } else if (myRequest.url == "/logout") {
        console.log(debug("Endpoint: " + myRequest.url));
        myResponseToggle = "is valid. Goodbye!";
    } else {
        console.log(debug('Not a valid endpoint: ' + myRequest.url));
      myResponseToggle = "is not valid.";
    }
    
    let myResponseAction = "Endpoint " + '"' + myRequest.url + '" ' + myResponseToggle;
      console.log(debug(myResponseAction));

    myResponse.writeHead(200, {
      "Content-Type": "text/plain",
    });
    myResponse.end(myResponseAction + "\n");
  },
);

myServer.listen(8080, "0.0.0.0");