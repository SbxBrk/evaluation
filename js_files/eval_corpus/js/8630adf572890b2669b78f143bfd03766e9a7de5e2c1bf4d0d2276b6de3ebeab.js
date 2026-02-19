
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = Array();
FuzzerInjectionPoint(3);
    v6[103] = a2;
FuzzerInjectionPoint(4);
    v6.indexOf(a3, 103);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0(f0, f0, f0);
FuzzerInjectionPoint(7);