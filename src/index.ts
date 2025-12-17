import { Dog, Cat, Animal } from "./animals.js";
import { ColoredCircle, ColoredRectangle } from "./shapes.js";
import { WashingMachine, Refrigerator, Appliance } from "./appliances.js";
import { SavingsAccount, CheckingAccount } from "./accounts.js";
import { Audio, Video } from "./media.js";


const animals: Animal[] = [new Dog(), new Cat()];
animals.forEach(a => console.log(a.makeSound()));


const shapes = [new ColoredCircle(8, "Red"), new ColoredRectangle(4, 6, "Blue")];
shapes.forEach(s => console.log(s.color, s.calculateArea()));


const appliances: Appliance[] = [new WashingMachine(), new Refrigerator()];
appliances.forEach(a => { a.turnOn(); a.turnOff(); });


const savings = new SavingsAccount(0.05);
savings.deposit(1000);
savings.withdraw(200);
console.log("Savings balance:", savings.balance);

const checking = new CheckingAccount(2);
checking.deposit(500);
checking.withdraw(100);
console.log("Checking balance:", checking.balance);


const mediaItems = [new Audio(), new Video()];
mediaItems.forEach(m => m.play());
