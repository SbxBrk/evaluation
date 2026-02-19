
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v3 = `-131369377${9007199254740990}13634`;
FuzzerInjectionPoint(3);
    const v6 = Array(122);
FuzzerInjectionPoint(4);
    v6.fill(f1);
FuzzerInjectionPoint(5);
    const v8 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(6);
    const v10 = ({ __proto__: v6, ...v8 }).toLocaleString();
FuzzerInjectionPoint(7);
    v10.match(v10);
FuzzerInjectionPoint(8);
    return v3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
try { f1(f1); } catch (e) {}
FuzzerInjectionPoint(11);