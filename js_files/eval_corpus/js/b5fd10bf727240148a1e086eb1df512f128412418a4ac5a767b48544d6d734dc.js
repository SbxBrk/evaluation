
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(114);
FuzzerInjectionPoint(2);
class C4 {

    constructor(a6, a7, a8) {
FuzzerInjectionPoint(4);
        v2.indexOf(a7, a6);
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
new C4(114, -11n);