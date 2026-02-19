
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3, a4, a5) {
FuzzerInjectionPoint(3);
        arguments[979] = arguments;
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
new C0();