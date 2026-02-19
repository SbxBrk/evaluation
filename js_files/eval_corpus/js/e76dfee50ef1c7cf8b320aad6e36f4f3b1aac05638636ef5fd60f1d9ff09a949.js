
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(64);
FuzzerInjectionPoint(2);
Object.defineProperty(v2, "length", { writable: true, value: 64 });
FuzzerInjectionPoint(3);
({}).constructor.seal(v2);
FuzzerInjectionPoint(4);
const v7 = [-32251];
FuzzerInjectionPoint(5);
class C8 {

    constructor(a10, a11, a12) {
FuzzerInjectionPoint(7);
        a12[536870912] **= a11;
FuzzerInjectionPoint(8);
        v7.__proto__ = v2;
FuzzerInjectionPoint(9);
        v7.concat();
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C8(-32251, -32251, v7);