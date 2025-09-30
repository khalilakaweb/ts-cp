//define a vehicule interface
//implement the interface in a class
var Car = /** @class */ (function () {
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    Car.prototype.start = function () {
        console.log("The car ".concat(this.make, " ").concat(this.model, " is starting ").concat(this.year, "."));
    };
    return Car;
}());
var myCar = new Car("Toyota", "Corolla", 2020);
//call the start method
myCar.start();
