
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakMap();
FuzzerInjectionPoint(2);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(4);
        const v6 = this.constructor;
FuzzerInjectionPoint(5);
        try { new v6(); } catch (e) {}
FuzzerInjectionPoint(6);
        v1.set(this);
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C2(WeakMap, v1);