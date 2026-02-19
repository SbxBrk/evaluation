
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = new Array();
FuzzerInjectionPoint(3);
    const v7 = { ...v6 };
FuzzerInjectionPoint(4);
    v6[103] = -0.0;
FuzzerInjectionPoint(5);
    return -0.0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0(f0, f0, f0);
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);