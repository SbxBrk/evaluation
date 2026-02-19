
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Array {

    constructor(a4, a5) {
FuzzerInjectionPoint(3);
        super();
FuzzerInjectionPoint(4);
        super.length = 5;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
new C2(5, C2);