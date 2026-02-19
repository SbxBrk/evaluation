
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(2);
    a6.split(a6, 1.0);
FuzzerInjectionPoint(3);
    return f4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f4(-439848.9526752329, "6");
FuzzerInjectionPoint(6);
f4(1.0, "object");
FuzzerInjectionPoint(7);