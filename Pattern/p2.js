const a = 5;
let str = "";
for(i=1;i<=a;i++){
    for(k=a-i; k>=0; k--){
        str += " ";
    }
    for(j=1;j<=i;j++){
        str += j+" ";
    }
    str += "\n";
}
console.log(str)