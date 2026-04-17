

var name = prompt("Enter your Name")
var className = prompt("Enter your class");

var num1 = "012";
var num2 = "345";
var num3 = "67";
var num4 = "89";

if (className < 5 || className > 12 ) {
    alert(" your class dosent found 8")
    className = 8;
}

var all = num1 + num2 + num3 + num4;
var RollNumber = "" ;
for (var i = 0; i < className ; i++){
    var random = Math.floor( Math.random() * all.length);
    var ch= all.charAt(random);
    RollNumber = RollNumber + ch;
}
alert("Hello" + " " + name + "\nyour Roll  Number for the class " +className + "  is :" + RollNumber);