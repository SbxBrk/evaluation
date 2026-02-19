
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
gc();
FuzzerInjectionPoint(5);
Math.valueOf = f0;
FuzzerInjectionPoint(6);
function f5(a6, a7) {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Math[Symbol] = f5;
FuzzerInjectionPoint(9);