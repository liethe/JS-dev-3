let a = 0;
let b = 1;
let sayac = 1;

document.write("<h3>Fibonacci Serisi:</h3>");

while (sayac <= 20) {
    document.write(a + "<br>");
    let gecici = a + b;
    a = b;
    b = gecici;
    sayac++;
}