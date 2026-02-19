
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [3.0];
FuzzerInjectionPoint(2);
class C3 {

    constructor(a5, a6, a7, a8) {
FuzzerInjectionPoint(4);
        a7.length = 1;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
new C3(3.0, 2.2250738585072014e-308, v2);