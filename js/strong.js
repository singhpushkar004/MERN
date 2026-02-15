var n = 160;
let tmp=n
let sum = 0;
while(n>0){
    d = n%10
    a = fun(d)
    sum = sum + a
    n = parseInt(n/10)
}

function fun(d){
    s = 1
    for(i=d;i>0;i--){
        s = s*i
    }
    return s
}

if(tmp==sum){
    console.log("Strong Number")
}
else{
    console.log("Not a Strong Number")
}