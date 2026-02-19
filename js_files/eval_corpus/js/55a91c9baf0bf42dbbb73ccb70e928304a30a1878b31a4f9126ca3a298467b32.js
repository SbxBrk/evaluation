
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307]).toLocaleString();
FuzzerInjectionPoint(2);
const v5 = [9007199254740990,-65537,65536];
FuzzerInjectionPoint(3);
function F6(a8, a9, a10, a11) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    v1.localeCompare(("undefined").constructor.fromCharCode(1, 4294967296, F6, a11));
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F6(v5, v5, 64, -1);
FuzzerInjectionPoint(8);