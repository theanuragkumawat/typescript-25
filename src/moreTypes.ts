let response: any = "42"
let numericLength: number = (response as string).length

type book = {
    name: string
}

let bookString = '{ name: "who moved my cheese" }'
let bookObject = JSON.parse(bookString) as book
console.log(bookObject.name);

const inputElement = document.getElementById("username") as HTMLInputElement

let value: any = "Chai"
value = [1,2,3]
value = 2.5
value.toUpperCase()

let newValue: unknown = "Chai"
newValue = [1,2,3]
newValue = 2.5
if(typeof newValue === "string") newValue.toUpperCase()

    try {
        
    } catch (error) {
        if(error instanceof Error){
            console.log(error.message);
        } else{
            console.log("Error:",error);
        }
    }

const data:unknown = "string data"
const stringData: string = data as string

type Role = "admin" | "user" | "superadmin" 
function redirectBasedOnRole(role:Role): void {
    if (role === "admin") {
        console.log("Redirecting to admin dashboard");
        return
    } if(role === "user") {
        console.log("Redirecting to user profile");
        return
    }
    role;   
}