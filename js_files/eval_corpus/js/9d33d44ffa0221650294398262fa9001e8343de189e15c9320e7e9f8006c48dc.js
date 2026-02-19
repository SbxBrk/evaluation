
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    arguments[1816] = arguments;
FuzzerInjectionPoint(3);
    for (const v6 in arguments) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return arguments;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(1073741823);
FuzzerInjectionPoint(8);