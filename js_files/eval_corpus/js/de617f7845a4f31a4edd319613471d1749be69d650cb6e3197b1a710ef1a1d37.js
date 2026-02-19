
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    /\8Ou/i;
FuzzerInjectionPoint(3);
    (3270)[/TB(?<a>.)\k<a>abc|def|ghi(ab)\1[\cA](?:a{5,1000000}){3,1000000}/mudgy];
FuzzerInjectionPoint(4);
    const v8 = Array(122);
FuzzerInjectionPoint(5);
    v8.fill(f0);
FuzzerInjectionPoint(6);
    const v10 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(7);
    const v12 = ({ __proto__: v8, ...v10 }).toLocaleString(122, a1, Array);
FuzzerInjectionPoint(8);
    v12.match(v12);
FuzzerInjectionPoint(9);
    return v12;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
try { f0(); } catch (e) {}
FuzzerInjectionPoint(12);