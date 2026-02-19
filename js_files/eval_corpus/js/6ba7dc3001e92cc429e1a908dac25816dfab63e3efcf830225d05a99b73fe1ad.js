
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Set {

    constructor(a3, a4) {

    }

}
FuzzerInjectionPoint(5);
try { new C1(Set, C1); } catch (e) {}