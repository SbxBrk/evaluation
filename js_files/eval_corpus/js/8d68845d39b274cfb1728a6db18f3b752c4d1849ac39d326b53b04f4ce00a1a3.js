
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = -Infinity;
FuzzerInjectionPoint(2);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    Math.exp(v0);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F1(v0, F1, F1);
FuzzerInjectionPoint(7);