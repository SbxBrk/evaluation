
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    arguments[1073741824] = a2;
FuzzerInjectionPoint(3);
    arguments[0] = arguments;
FuzzerInjectionPoint(4);
    arguments[1073741824] = arguments;
FuzzerInjectionPoint(5);
    return a2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(3868);
FuzzerInjectionPoint(8);
f1(f1)[1073741824];
FuzzerInjectionPoint(9);