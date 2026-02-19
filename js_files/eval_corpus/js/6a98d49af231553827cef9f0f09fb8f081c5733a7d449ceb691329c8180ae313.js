
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    arguments[2845] = Date;
FuzzerInjectionPoint(3);
    return arguments.constructor.entries(arguments);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1(Date);
FuzzerInjectionPoint(6);