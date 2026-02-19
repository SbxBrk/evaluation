
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = (-2.2250738585072014e-308).toExponential(Date);
FuzzerInjectionPoint(2);
const v3 = [-9007199254740990,-10,-5,1073741824,268435456,2147483648,-24155458,-11];
FuzzerInjectionPoint(3);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    a7 - a7;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F4(v3, v2);
FuzzerInjectionPoint(8);