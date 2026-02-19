
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakMap();
FuzzerInjectionPoint(2);
class C2 {

    constructor(a4, a5, a6) {
FuzzerInjectionPoint(4);
        const v7 = this.constructor;
FuzzerInjectionPoint(5);
        try { new v7(this); } catch (e) {}
FuzzerInjectionPoint(6);
        v1.set(this, a4);
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C2(C2, v1, C2);
FuzzerInjectionPoint(10);
gc();