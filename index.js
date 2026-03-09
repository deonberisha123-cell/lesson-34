// function printNames(){
//     document.write("John");
//     document.write("<br>");
//     setTimeout(function(){document.write("Orgesa");}, 3000);
//     document.write("Bob");
// }

// printNames();

var colors = ['red','green','blue','purple'];

function changeBgColor(){
    document.querySelector('body').style.background =
    colors[Math.floor(Math.random()*colors.length)];
}



var p = ['Leart','Orgesa','Erela','Orik'];

function changeName(){
    document.querySelector('body').innerHTML =
    p[Math.floor(Math.random()*p.length)];
}
setInterval(changeBgColor, 1000);
setInterval(changeName, 1000);