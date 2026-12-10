function bi2dec(binary){
    let d=0;
    const leonid = binary.length-1
    for (let i=0; i<binary.length; i++){ //for every i, i must but less than binary length and i increases by 1 every time
        let exp=leonid-i; //the exponent is less than the length of the binary minus 1 minus i
        let factor = 2**exp; //factor is equal to 2 to the power of the exponent
        d += binary[i]*factor; //the digit at this loop of the binary number times the factor is added to d
    }
    console.log(d)
}
bi2dec("10101");

function dec2bi(decimal){
    let b="";
    while(decimal>0){
        b += decimal % 2;
        decimal = Math.floor(decimal/2)
    };
    console.log(b);
}
dec2bi(21);

let x =[1, 3, 6, 9];
let y =[1,5,6,3,0,4];
let z=[...y]; //[1,3,6,9,5,3,0,4]
z+=[...x]
function comList(a,b,c){
    for (let i=0; i<a.length;i++){
        if (c[i]){
            return;
        } else{
            c.push(a[i]);
        };
    };
    for (let i=0; i<b.length;i++){
        if (c[i]){
            return;
        } else{
            c.push(b[i]);
        };
    };
    console.log(c)
};
comList(x,y,z);
console.log(z);