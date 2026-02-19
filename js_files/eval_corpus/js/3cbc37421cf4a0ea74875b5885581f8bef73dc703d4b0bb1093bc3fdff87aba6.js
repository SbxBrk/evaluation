
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = String.fromCodePoint(49737);
FuzzerInjectionPoint(2);
function F3(a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    v2.normalize("NFKD").normalize();
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F3();
FuzzerInjectionPoint(7);