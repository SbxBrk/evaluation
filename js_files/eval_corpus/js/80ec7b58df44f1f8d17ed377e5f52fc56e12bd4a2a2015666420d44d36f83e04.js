
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(3);
        Math.cos(a6);
FuzzerInjectionPoint(4);
        Math.log1p(3);
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
new C3(2, -268435456);
FuzzerInjectionPoint(8);
new C3(3, 2);