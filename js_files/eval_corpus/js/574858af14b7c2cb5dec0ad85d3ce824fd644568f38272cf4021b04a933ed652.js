
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = !(a1 !== a1);
FuzzerInjectionPoint(3);
    v6 && v6;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);