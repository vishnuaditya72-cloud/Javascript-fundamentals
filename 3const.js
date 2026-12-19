function addition() {
    const v1 = 20;
    const v2 = 25;
    const flag = true;
    if(flag) {
        const total = v1 + v2;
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
    const value = "As cool as water"
}

hoisting()

// ReferenceError: Cannot access 'value' before initialization

const subject = "Mathematics"   // possibility
subject = "Science"      // can not be done


//  Const is also block scoped.