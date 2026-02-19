
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -1210003754n == (-1210003754n).toString();
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f1.toString = f1;
FuzzerInjectionPoint(5);
f1.toString(-1210003754n, f1, f1, -1210003754n);
FuzzerInjectionPoint(6);