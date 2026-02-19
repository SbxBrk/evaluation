
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return arguments.constructor.freeze(arguments);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = f0();
FuzzerInjectionPoint(5);
function F5(a7, a8) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    a7[3];
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F5(v4);
FuzzerInjectionPoint(10);