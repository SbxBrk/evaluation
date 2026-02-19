
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [BigUint64Array];
FuzzerInjectionPoint(2);
class C5 {

    constructor(a7, a8, a9, a10) {
FuzzerInjectionPoint(4);
        v2[a7] %= 129;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
new C5(8);
FuzzerInjectionPoint(8);
new C5(4294967295);