
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-32251,-32251,-32251,-32251,-32251];
FuzzerInjectionPoint(2);
const v3 = ["number","number"];
FuzzerInjectionPoint(3);
class C4 {

    constructor(a6, a7, a8) {
FuzzerInjectionPoint(5);
        a8[536870912] **= "number";
FuzzerInjectionPoint(6);
        v3.__proto__ = v2;
FuzzerInjectionPoint(7);
        v3.concat(v3, a8, this, a8, -32251);
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C4(-32251, -32251, v3);