
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ["number"];
FuzzerInjectionPoint(2);
const v3 = [v2,v2];
FuzzerInjectionPoint(3);
class C4 {

    constructor(a6, a7, a8) {
FuzzerInjectionPoint(5);
        a8[536870912] **= a6;
FuzzerInjectionPoint(6);
        v3.__proto__ = v2;
FuzzerInjectionPoint(7);
        v3.concat(a6, this, a7, -32251);
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C4(-32251, -32251, v3);