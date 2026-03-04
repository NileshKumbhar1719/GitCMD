




// document.getElementById("btn").addEventListener("click",function(){
//     document.getElementById("demo").innerText="hello every one";
// })

const user = {
    name: "Alice",
    age: 25,
    address: 'hirapur',
    pin: 1212
};


localStorage.setItem("user", JSON.stringify(user))



let nilesh = document.getElementById("demo")
nilesh.addEventListener("mouseenter", changeText)
nilesh.addEventListener("mouseleave", change)


function changeText() {
    document.getElementById("demo").innerText = "hello nilesh hiiiiiiiiiiiiiiii........................"
}

function change() {
    document.getElementById("demo").innerText = "hello nilesh hellloooooooooo........................"
}

function Onclick() {
    alert("succefully submit")
}

onclick();

// let stu = {
//     name: "Nilesh",
//     age: 30,
//     address: "123 Main St",
//     city: "Pune",

// }

function displayStudentInfo(stu) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (stu) {
                reject("Student information is not available.");
            } else {
                document.getElementById("output").innerHTML = `
                    <div class="info"><strong>Name:</strong> ${stu.name}</div>
                    <div class="info"><strong>Age:</strong> ${stu.age}</div>
                    <div class="info"><strong>Address:</strong> ${stu.address}</div>
                    <div class="info"><strong>City:</strong> ${stuq.city}</div>
                `;

                console.log(stu);

                resolve(stu); // success
            }
        }, 2000)
    });
}

displayStudentInfo(stu)
    .then(stu => {
        console.log("Student information displayed successfully:", stu);
    })
    .catch(error => {
        console.error("Error displaying student information:", error);
    });


    ////helllo every one
    // Iteration: 0
    // Iteration: 1
    // Iteration: 2