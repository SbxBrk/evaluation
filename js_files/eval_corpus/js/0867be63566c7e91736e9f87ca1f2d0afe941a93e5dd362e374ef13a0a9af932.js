
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    return 9007199254740992n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Number.toString = f3;
FuzzerInjectionPoint(5);
Number.parseInt(Number, 16);
FuzzerInjectionPoint(6);