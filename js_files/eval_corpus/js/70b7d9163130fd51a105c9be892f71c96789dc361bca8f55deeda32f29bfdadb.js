
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -9223372036854775807n + -9223372036854775807n;
FuzzerInjectionPoint(2);
class C2 {

    constructor(a4, a5, a6) {
FuzzerInjectionPoint(4);
        a5--;
FuzzerInjectionPoint(5);
        a5--;
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C2(v1, v1);