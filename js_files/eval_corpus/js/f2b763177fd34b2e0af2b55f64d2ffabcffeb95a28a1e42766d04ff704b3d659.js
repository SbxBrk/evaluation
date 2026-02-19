
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakMap();
FuzzerInjectionPoint(2);
class C2 {

    constructor(a4, a5, a6) {
FuzzerInjectionPoint(4);
        v1.set(this, a4 * a4);
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v9 = new C2();
FuzzerInjectionPoint(8);
const v10 = v9.constructor;
FuzzerInjectionPoint(9);
new v10();
FuzzerInjectionPoint(10);
new v10();
FuzzerInjectionPoint(11);
gc();