
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    return 1024;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Uint16Array.toString = f2;
FuzzerInjectionPoint(5);
Math.acosh(Uint16Array);
FuzzerInjectionPoint(6);