function LeftAngledTriangle(n){
    for(var i=1;i<=n;i++){
        var row="";
        for(var j=1;j<=2*n-i;j++){
            row+=" ";
        }
        for(var k=1;k<=i;k++){
            row+="x";
    }
    console.log(row);
}
}
LeftAngledTriangle(5);
