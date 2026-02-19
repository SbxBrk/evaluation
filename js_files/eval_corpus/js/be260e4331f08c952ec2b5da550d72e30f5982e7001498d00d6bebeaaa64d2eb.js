
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3) {
FuzzerInjectionPoint(3);
        Object.defineProperty(this, "p26", { set: -3 });
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
try { new C1(); } catch (e) {}