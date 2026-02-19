
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f9(a10) {
FuzzerInjectionPoint(2);
    const v13 = --a10;
FuzzerInjectionPoint(3);
    v13 ^ -268435456;
FuzzerInjectionPoint(4);
    -v13;
FuzzerInjectionPoint(5);
    return a10;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);