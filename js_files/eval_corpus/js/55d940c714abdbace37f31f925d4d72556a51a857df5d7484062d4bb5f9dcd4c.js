
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    arguments[2] = arguments;
FuzzerInjectionPoint(6);
    return arguments;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(f2, f0, f2);
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);