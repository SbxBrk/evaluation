
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = Array(122);
FuzzerInjectionPoint(5);
const v8 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(6);
const v9 = { __proto__: v7, ...v8 };
FuzzerInjectionPoint(7);
v9[37] = F0;
FuzzerInjectionPoint(8);
v9.splice(Int32Array);
FuzzerInjectionPoint(9);