
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return 0.0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    return 0.0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2.toString = f3;
FuzzerInjectionPoint(8);
Math.asin(f2);
FuzzerInjectionPoint(9);