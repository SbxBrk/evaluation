
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v8 = ("63515").constructor.fromCodePoint("63515", 12)[1];
FuzzerInjectionPoint(5);
v8.substring(F0, v8);
FuzzerInjectionPoint(6);