function InverseLeftAngledTriangle(n){
    for(var i=1;i<=n;i++){
        var row="";
        for(var j=1;j<=2*i-1;j++){
            row+=" ";
            
        }
        for(var k=1;k<=n-i-1;k++){
            row+="x ";
        }
        console.log(row);
    }
}
InverseLeftAngledTriangle(4);
