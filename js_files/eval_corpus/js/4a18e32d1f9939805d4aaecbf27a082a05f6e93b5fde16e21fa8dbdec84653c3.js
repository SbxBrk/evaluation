
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = /Q?/mudgi;
FuzzerInjectionPoint(3);
    class C4 {

        [v3];

    }
FuzzerInjectionPoint(6);
    const v5 = new C4();
FuzzerInjectionPoint(7);
    const t6 = v5.constructor;
FuzzerInjectionPoint(8);
    new t6();
FuzzerInjectionPoint(9);
    return v3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0(f0, f0);
FuzzerInjectionPoint(12);
f0();