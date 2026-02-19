
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    a2.apply();
FuzzerInjectionPoint(3);
    return a2(45103);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new Promise(f1);
FuzzerInjectionPoint(6);