
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v5 = `-131369377${887817.6743419173 ^ Int32Array}13634`;
FuzzerInjectionPoint(3);
    const v8 = Array(122);
FuzzerInjectionPoint(4);
    v8.fill(f0);
FuzzerInjectionPoint(5);
    const v10 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(6);
    const v12 = ({ __proto__: v8, ...v10 }).toLocaleString();
FuzzerInjectionPoint(7);
    v12.match(v12);
FuzzerInjectionPoint(8);
    return v5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
try { f0(); } catch (e) {}
FuzzerInjectionPoint(11);