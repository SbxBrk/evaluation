
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    let v0 = 1073741825;
FuzzerInjectionPoint(3);
    (v0--).cos();
FuzzerInjectionPoint(4);
} catch(e3) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);