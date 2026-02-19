
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = new F0();
FuzzerInjectionPoint(5);
const v3 = {};
FuzzerInjectionPoint(6);
const v6 = Array(122);
FuzzerInjectionPoint(7);
const v7 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(8);
({ __proto__: v6, 8: v3, ...v7 }).toLocaleString(F0, v3, v7, F0, Array).replace(v2);
FuzzerInjectionPoint(9);