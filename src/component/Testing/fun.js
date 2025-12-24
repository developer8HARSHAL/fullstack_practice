function add (a,b){
    return a+b;
}
function sub(a,b){
    return a-b;
}

function obj(){
    return [1,2,3]
}

function ide(){
    return {
        id:1,
        name:"harshal"
    }
}

let total=0;

function debt(n){
     total+=n
     return total;
}
function reset(){
    total=0;
}
module.exports ={add,sub,obj,ide,debt,reset};