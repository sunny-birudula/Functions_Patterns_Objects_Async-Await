function Diamond(n){
    for(var i=1;i<=n;i++){
        var row="";
        for(var j=1;j<=2*n-i;j++){
            row+=" ";
            
        }
        for(var k=1;k<=2*i-1;k++){
            row+="x ";
        }
        console.log(row);
    }
    for(var k=i-1;k>0;k--){
      var row="";
        for(var j=1;j<=2*n-i;j++){
            row+=" ";
        }
        for(var k=1;k<=2*i-1;k++){
            row+="x ";
        }
        console.log(row);
    }
}