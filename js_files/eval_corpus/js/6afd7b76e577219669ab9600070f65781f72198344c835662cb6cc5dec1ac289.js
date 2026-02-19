
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return arguments.constructor.entries(arguments);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f1(Float32Array);
FuzzerInjectionPoint(5);