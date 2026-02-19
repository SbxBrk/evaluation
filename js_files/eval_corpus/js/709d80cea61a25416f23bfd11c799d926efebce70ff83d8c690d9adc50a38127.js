
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.9223520100803064,-1000000000000.0,-1000000000000.0,NaN];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    const v5 = Array(122);
FuzzerInjectionPoint(4);
    Array[/(\2)(\1)+/mudi] = v0;
FuzzerInjectionPoint(5);
    v5.fill(f1);
FuzzerInjectionPoint(6);
    const v8 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(7);
    const v10 = ({ __proto__: v5, ...v8 }).toLocaleString();
FuzzerInjectionPoint(8);
    v10.match(v10);
FuzzerInjectionPoint(9);
    return v0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
try { f1(v0); } catch (e) {}
FuzzerInjectionPoint(12);