
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Date {

    constructor(a4, a5) {
FuzzerInjectionPoint(3);
        super(-12);
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v6 = new C2();
FuzzerInjectionPoint(7);
v6.getDay();