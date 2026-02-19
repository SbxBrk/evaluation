
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [33764,-33324,997238963,4096,-2134532272,9007199254740992,11];
FuzzerInjectionPoint(2);
v0.splice(v0);
FuzzerInjectionPoint(3);
const v3 = [-32251,-32251,-32251,-32251];
FuzzerInjectionPoint(4);
class C4 {

    constructor(a6, a7, a8) {
FuzzerInjectionPoint(6);
        a8[536870912] **= a6;
FuzzerInjectionPoint(7);
        v3.__proto__ = v0;
FuzzerInjectionPoint(8);
        v3.concat(a6, a6, v0, a7, a8);
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new C4(-32251, -32251, v3);