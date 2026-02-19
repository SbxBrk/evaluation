
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C4 {

    constructor(a6, a7, a8) {
FuzzerInjectionPoint(3);
        ("symbol").concat(a8).match(a7);
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
new C4(9, 4, 2264);
FuzzerInjectionPoint(7);
/9[\cA]/msg.constructor.rightContext;