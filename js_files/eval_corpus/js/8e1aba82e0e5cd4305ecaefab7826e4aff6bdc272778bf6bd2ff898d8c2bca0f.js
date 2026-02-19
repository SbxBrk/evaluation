
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new WeakMap();
FuzzerInjectionPoint(2);
class C3 {

    constructor(a5, a6, a7) {
FuzzerInjectionPoint(4);
        v2.set(this, a5 * a5);
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v10 = new C3();
FuzzerInjectionPoint(8);
const t7 = v10.constructor;
FuzzerInjectionPoint(9);
new t7();
FuzzerInjectionPoint(10);
gc();