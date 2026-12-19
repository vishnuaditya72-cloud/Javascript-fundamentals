function addition() {
    let v1 = 20;
    let v2 = 25;
    let flag = true;
    if(flag) {
        let total = v1 + v2;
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
//ReferenceError: total is not defined


function hoisting(){
    console.log(value);
    let value = "As cool as water"
}

hoisting()

// ReferenceError: Cannot access 'value' before initialization



// possibilities

let subject 
subject = "Science"      // can be done


// Let is block scoped.