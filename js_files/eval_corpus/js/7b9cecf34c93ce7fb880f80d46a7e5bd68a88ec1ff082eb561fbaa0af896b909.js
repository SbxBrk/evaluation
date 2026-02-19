
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = Map.constructor;
FuzzerInjectionPoint(2);
t0(13n);
FuzzerInjectionPoint(3);
class C21 {

    constructor(a23, a24, a25, a26) {
FuzzerInjectionPoint(5);
        a23--;
FuzzerInjectionPoint(6);
    }

}