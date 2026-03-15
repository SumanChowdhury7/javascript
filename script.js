// class User{
//     constructor(n,e){
//         this.name = n;
//         this.email = e;
//     }
//     login(){
//         console.log("User logged in");
//     }
// }

// let u1 = new User("suman","suman@s");
// let u2 = new User("b","b@s");
// let u3 = new User("c","c@s");
// let u4 = new User("d","d@s");
// let u5 = new User("e","e@s");
// u1.login();

// let product = {
//     name: "cap",
//     price : 5000,
//     discountedPrice: function(){
//         return this.price - 500;
//     }
// }
// console.log(product.discountedPrice());

// class Car {
//     constructor(brand,speed){
//         this.brand=brand;
//         this.speed = speed;
        
//     }
//     drive(){
//             console.log(this.brand +" can go upto " +this.speed+" kmph");
//         }
// }
// let audi = new Car("Audi",250);
// audi.drive();
// let BMW = new Car("BMW",300);
// BMW.drive();


class Student{
    constructor(name,roll){
        this.name = name;
        this.roll = roll;
    }
    introduce(){
        return "hi i am " + this.name + " and my roll no is " + this.roll;
    }
}

let s1 = new Student("suman",1);