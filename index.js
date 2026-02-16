var express = require("express");
var app = express();
app.get('/',function(req,resp){
    resp.send("Hello from API");
});
//time route
app.get('/time',function(req,resp){
    var time=new Date().toLocaleTimeString();
    resp.send(`Time is: ${time}`);
});
//date route
app.get('/date',function(req,resp){
    var date=new Date().toLocaleDateString();
    resp.send(`Date is: ${date}`);
});

//parametrized routes
app.get('/wishes/:name',function(req,resp){
    var name = req.params.name;
    resp.send(`Hello ${name}`);
})

var express = require("express");
 
var app = express();
 
app.get('/',function(req,resp){
    resp.send("Hello from API");
});
app.get('/square/:n',function(req,resp){
    var n = req.params.n;
    resp.send(`Square of ${n} is: ${n*n}`)
});
app.get('/square/:n',function(req,resp){
    var n = req.params.n;
    resp.send(`Square of ${n} is: ${n+n}`)
});
app.get('/addition/:a/:b',function(req,resp){
    var a = Number(req.params.a);
    var b =Number( req.params.b);
    var c = a+b;
    resp.send(`Add of ${a} and ${b} is: ${c}`);
});


app.listen(8000,()=>console.log("API started listening...."));