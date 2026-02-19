
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint16Array(3598);
FuzzerInjectionPoint(2);
class C4 {

    constructor(a6, a7, a8, a9) {
FuzzerInjectionPoint(4);
        for (const v10 of v3) {
FuzzerInjectionPoint(5);
            (a9 ? v3 : a9)[2881];
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C4(3598, 3598, 15, 3598);