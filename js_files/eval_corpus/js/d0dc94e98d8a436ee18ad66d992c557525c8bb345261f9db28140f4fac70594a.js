
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    /\c~A9\p{Script=Greek}Y/sgy;
FuzzerInjectionPoint(3);
    const v5 = Array(122);
FuzzerInjectionPoint(4);
    v5.fill(f0);
FuzzerInjectionPoint(5);
    const v7 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(6);
    const v9 = ({ __proto__: v5, ...v7 }).toLocaleString();
FuzzerInjectionPoint(7);
    return v9.match(v9);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
try { f0(f0); } catch (e) {}
FuzzerInjectionPoint(10);