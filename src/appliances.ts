export abstract class Appliance {
  abstract turnOn(): void;
  abstract turnOff(): void;
}

export class WashingMachine extends Appliance {
  turnOn(): void { console.log("Washing machine is ON"); }
  turnOff(): void { console.log("Washing machine is OFF"); }
}

export class Refrigerator extends Appliance {
  turnOn(): void { console.log("Refrigerator is ON"); }
  turnOff(): void { console.log("Refrigerator is OFF"); }
}
