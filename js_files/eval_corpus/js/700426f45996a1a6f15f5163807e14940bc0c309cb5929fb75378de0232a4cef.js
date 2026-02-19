
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [8,8,8,8];
FuzzerInjectionPoint(2);
class C4 {

    constructor(a6, a7, a8, a9) {
FuzzerInjectionPoint(4);
        a6++;
FuzzerInjectionPoint(5);
        v1[a6] %= 129;
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C4(8);
FuzzerInjectionPoint(9);
new C4(4294967295);