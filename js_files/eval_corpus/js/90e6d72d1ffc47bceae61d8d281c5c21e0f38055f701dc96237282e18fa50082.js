
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f3(a4) {
FuzzerInjectionPoint(3);
        return a4;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    Object.defineProperty(arguments, 1238313668, { enumerable: true, set: f3 });
FuzzerInjectionPoint(6);
    return arguments.constructor.values(arguments);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0(f0);
FuzzerInjectionPoint(9);