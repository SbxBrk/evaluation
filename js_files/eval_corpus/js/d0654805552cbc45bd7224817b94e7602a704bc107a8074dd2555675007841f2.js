
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakMap();
FuzzerInjectionPoint(2);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(4);
        v1.set(this);
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
new C2();
FuzzerInjectionPoint(8);
gc();