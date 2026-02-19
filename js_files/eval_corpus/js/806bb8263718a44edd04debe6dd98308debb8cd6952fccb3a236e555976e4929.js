
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [268435441,2147483647,-1268653617];
FuzzerInjectionPoint(2);
const v2 = [v0,v0,v0];
FuzzerInjectionPoint(3);
class C3 {

    constructor(a5, a6, a7) {
FuzzerInjectionPoint(5);
        a7[536870912] **= a6;
FuzzerInjectionPoint(6);
        v2.__proto__ = v0;
FuzzerInjectionPoint(7);
        v2.concat();
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C3(-32251, -32251, v2);