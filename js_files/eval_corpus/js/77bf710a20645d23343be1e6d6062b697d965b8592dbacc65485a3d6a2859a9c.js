
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3) {
FuzzerInjectionPoint(3);
        function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
            ({}).constructor.freeze(a7);
FuzzerInjectionPoint(5);
            return a7;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        const v12 = constructor();
FuzzerInjectionPoint(8);
        f4(v12, f4, v12);
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new C0(C0, C0);
FuzzerInjectionPoint(12);
new C0();