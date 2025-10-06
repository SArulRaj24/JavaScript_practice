let user={
    name:"ram",
    age:34,
    login(){
        console.log("logged in")
        console.log(this.name + " is logged in");
    },
    logout(){
        console.log("logged out")
    }
}
// user.login();
// user.logout();

class User{
    static cnt=0;
    constructor(name,age){
        this.name=name;
        this.age=age
        User.cnt++;
        console.log("Total Users: " + User.cnt);
    }
    login(){
        console.log("logged in")
        console.log(this.name+" is logged in")
    
    }
    logout(){
        console.log("logged out")
    }
    static displayCount(){
        console.log("Total Users: " + User.cnt);
    }
    
}
let user1=new User("ram",45)
let user3= new User("shyam", 30);
user1.login()
user3.login()
User.displayCount(); // Accessing static method 


//inheritance

class PaidUser extends User{
    constructor(name, age){
        super(name, age);
        this.subscriptionType = "Paid";
    }

    message(){

        console.log("100GB")
        console.log(this.name + " has a " + this.subscriptionType + " subscription.");
    }

}

let paidUser1=new PaidUser("sita", 25);
paidUser1.login();
paidUser1.message(); // Accessing method from PaidUser class

//get and set

class Temperature {
    constructor(celsius) {
        this.celsius = celsius;
    }

    get fahrenheit() {
        return (this.celsius * 9/5) + 32;
    }

    set fahrenheit(value) {
        this.celsius = (value - 32) * 5/9;
    }
}

let temp=new Temperature(24);
console.log(temp.fahrenheit);