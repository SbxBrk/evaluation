
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v2 = new WeakMap();
FuzzerInjectionPoint(3);
class C3 {

    constructor(a5, a6, a7) {
FuzzerInjectionPoint(5);
        v2.set(this, a5);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C3(v0);
FuzzerInjectionPoint(9);
gc();