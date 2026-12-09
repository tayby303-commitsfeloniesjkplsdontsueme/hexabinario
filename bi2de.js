function bi2dec(binary){
    let d=0;
    const leonid = binary.length-1
    for (let i=0; i<binary.length; i++){
        let exp=leonid-i;
        let factor = 2**exp;
        d += binary[i]*factor;
    }
    console.log(d)
}
bi2dec("10101")

function dec2bi(decimal){
    let b=""
    for(let i=0; i<decimal; i++){}
}