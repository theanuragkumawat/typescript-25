function greet(person:string):string{
    return `Hello ${person}, Welcome to ts`
}

const person: string = "CHai aur Typescript"
console.log(greet(person))

let name = "Anurag"

let rollno:number = 12
rollno = 67

let isLoggedIn : boolean = false

let chai:string = "masalaChai"

let subs:number | string = "1M"  // union

let apiRequestStatus: "pending" | "success" | "error" = "pending"
apiRequestStatus = "success"

let airlineSeat: "aisle" | "window" | "middle" = "aisle"
airlineSeat = 'middle'

const orders = ["1","2","3",4]