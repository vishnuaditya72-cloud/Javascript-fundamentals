function addition() {
    var v1 = 20;
    var v2 = 25;
    var flag = true;
    if(flag) {
        var total = v1 + v2;
        console.log("Inside if block", "v1","  --  ", v1)
        console.log("Inside if block", "v2","  --  ", v2)
        console.log("Inside if block", "total","  --  ", total)
    }
        console.log("Outide if block", "v1","  --  ", v1)
        console.log("Outide if block", "v2","  --  ", v2)
        console.log("Outide if block", "total","  --  ", total)
}

addition()


// Inside if block v1   --   20
// Inside if block v2   --   25
// Inside if block total   --   45
// Outide if block v1   --   20
// Outide if block v2   --   25
// Outide if block total   --   45






function hoisting(){
    console.log(value);
    var value
}

// var is hoisted and initialized. thats why we get undefined.
// undefined
hoisting()

// Basically var is function scoped.