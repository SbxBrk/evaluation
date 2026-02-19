
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Math.sin(9007199254740991);
FuzzerInjectionPoint(5);
F0[Int16Array] ^= 196;
FuzzerInjectionPoint(6);