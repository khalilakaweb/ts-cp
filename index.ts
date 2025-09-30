//define a vehicule interface

interface vehicule {
  make: string;
  model: string;
  year: number;
  start(): void;
}

//implement the interface in a class

class Car implements vehicule {
  constructor(public make: string, public model: string, public year: number) {}

  start(): void {
    console.log(`The car ${this.make} ${this.model} is starting ${this.year}.`);
  }
}
let myCar = new Car("Toyota", "Corolla", 2020);

//call the start method
myCar.start();