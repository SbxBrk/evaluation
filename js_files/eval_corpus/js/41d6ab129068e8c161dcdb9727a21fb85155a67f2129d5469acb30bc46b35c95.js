
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    return -1464052413;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Float64Array.valueOf = f3;
FuzzerInjectionPoint(5);
Math.atan2(0, Float64Array);
FuzzerInjectionPoint(6);