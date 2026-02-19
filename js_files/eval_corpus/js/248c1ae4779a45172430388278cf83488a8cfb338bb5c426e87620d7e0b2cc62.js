
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
class C2 extends C1 {

    constructor(a4, a5, a6, a7) {
FuzzerInjectionPoint(5);
        super();
FuzzerInjectionPoint(6);
        (8015).toExponential(2);
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C2(C1, C1, C1, C2);