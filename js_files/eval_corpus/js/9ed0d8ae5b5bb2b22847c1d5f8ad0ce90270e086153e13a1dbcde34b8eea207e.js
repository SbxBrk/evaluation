
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    arguments[4] = arguments;
FuzzerInjectionPoint(3);
    return 9007199254740990;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f2(9007199254740990, -1, -1, f2, 9007199254740990);
FuzzerInjectionPoint(6);