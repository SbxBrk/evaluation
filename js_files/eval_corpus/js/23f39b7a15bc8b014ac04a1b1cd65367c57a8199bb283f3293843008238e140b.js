
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(3);
        a5--;
FuzzerInjectionPoint(4);
        Math.cos(a5);
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
new C2(2, -268435456);