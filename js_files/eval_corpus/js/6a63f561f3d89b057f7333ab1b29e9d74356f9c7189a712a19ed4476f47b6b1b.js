
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    return a5 | (a4 << a4);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f3(10000n, -2n);
FuzzerInjectionPoint(5);
f3(10000n, 7n);
FuzzerInjectionPoint(6);