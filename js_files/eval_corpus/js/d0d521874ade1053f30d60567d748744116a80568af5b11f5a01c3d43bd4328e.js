
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        this.toString = a2;
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v3 = new C0(C0);
FuzzerInjectionPoint(7);
const v5 = this.console;
FuzzerInjectionPoint(8);
try { v5.warn(v3); } catch (e) {}