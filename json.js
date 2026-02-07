var food = {
    name: "Pizza",
    price: 10,
    size: "medium"}

var myJSON = JSON.stringify(food); // sending to server
myobject = JSON.parse(myJSON); // receiving from server

async function add(c, d){
    result = await c + d;
    console.log(result);
}

add(5, 10);

function say(word, callback){
    console.log(word);
    callback();
}

function name(){
    console.log("My name is John");
}

say("Hello", name);