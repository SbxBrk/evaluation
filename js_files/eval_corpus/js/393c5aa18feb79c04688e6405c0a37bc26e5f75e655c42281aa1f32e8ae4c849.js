
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Map.bind();
FuzzerInjectionPoint(2);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(4);
        const v7 = this.constructor;
FuzzerInjectionPoint(5);
        try { new v7(v1); } catch (e) {}
FuzzerInjectionPoint(6);
        a5 instanceof a5;
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C3(WeakMap);