
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
class C1 {

    static {
FuzzerInjectionPoint(4);
        v0.__proto__ = this;
FuzzerInjectionPoint(5);
        new C1(v0);
FuzzerInjectionPoint(6);
    }

    constructor(a5, a6) {
FuzzerInjectionPoint(8);
        a5 instanceof a5;
FuzzerInjectionPoint(9);
    }

}