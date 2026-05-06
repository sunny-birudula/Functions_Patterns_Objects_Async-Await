
function InverseRightAngleTriangle(n){
    for(var i=1;i<=n;i++){
        var row="";
        for(var j=1;j<=n-i+1;j++){
            row+="x ";
        }
        console.log(row);
    }
}
InverseRightAngleTriangle(5);