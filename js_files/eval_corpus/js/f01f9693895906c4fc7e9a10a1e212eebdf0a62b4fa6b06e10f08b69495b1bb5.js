
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    try { Array.from(Array); } catch (e) {}
FuzzerInjectionPoint(3);
    /QL(a)\1([^123]ab|c)/vgi;
FuzzerInjectionPoint(4);
    const v6 = Array(122);
FuzzerInjectionPoint(5);
    v6.fill(f0);
FuzzerInjectionPoint(6);
    const v8 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(7);
    const v10 = ({ __proto__: v6, ...v8 }).toLocaleString();
FuzzerInjectionPoint(8);
    return v10.match(v10);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
try { f0(f0); } catch (e) {}
FuzzerInjectionPoint(11);