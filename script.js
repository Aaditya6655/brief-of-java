// number data type
var a = 3
var b = 5.97

// string data type
var name = 'Aaditya'

// boolean data type
student = true 

let x = 32

date = new Date()
document.write(date)

current_time = date.getHours();

/*
if(current_time > 12){
    current_time = current_time - 12;
}
*/
document.write("<br> The current time is: " + current_time)

function greetings(){

    if(current_time < 12){
        document.write("<h1> Good Morning </h1>")
    }
    else if (current_time > 12 && current_time < 16){
        document.write("<br> Good afternoon </h1>")
    }
    else{
        document.write("<h1> Good Evening </h1>")
    }
}
greetings()



var s = ' AM '
if(current_time > 12 ){
    current_time = current_time - 12;
    s = ' PM '
}

document.write(current_time + s)

document.write("<h1> Display Five random numbers</h1>")

var i = 1
while(i<=5){
    Math.random()
    document.write()
    i = i+1
}