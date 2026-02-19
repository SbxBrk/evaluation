
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307]).toLocaleString();
FuzzerInjectionPoint(2);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    v1.localeCompare(("undefined").constructor.fromCharCode(1));
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F2();
FuzzerInjectionPoint(7);