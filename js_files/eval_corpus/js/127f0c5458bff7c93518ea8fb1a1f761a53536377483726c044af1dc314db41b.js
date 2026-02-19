
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    f = "jUFKP";

    constructor(a4, a5, a6, a7) {
FuzzerInjectionPoint(4);
        super[a4] = a6;
FuzzerInjectionPoint(5);
        for (const v8 in this) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C2();
FuzzerInjectionPoint(10);
new C2(0n);