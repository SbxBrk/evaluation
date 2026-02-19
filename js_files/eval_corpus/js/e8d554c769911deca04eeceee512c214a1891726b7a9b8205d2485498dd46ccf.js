
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    a3.toString();
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1(f1, -5n);
FuzzerInjectionPoint(6);