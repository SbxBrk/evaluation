
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    /TB(?<a>.)\k<a>abc|def|ghi(ab)\1[\cA](?:a{5,1000000}){3,1000000}/mudgy;
FuzzerInjectionPoint(3);
    const v5 = Array(122);
FuzzerInjectionPoint(4);
    v5.fill(f0);
FuzzerInjectionPoint(5);
    const v7 = /TB(?<a>.)\k<a>abc|def|ghi(ab)\1[\cA](?:a{5,1000000}){3,1000000}/mudgy;
FuzzerInjectionPoint(6);
    const v8 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(7);
    v8[5] = v8;
FuzzerInjectionPoint(8);
    v8.unshift(v7);
FuzzerInjectionPoint(9);
    const v11 = ({ __proto__: v5, ...v8 }).toLocaleString();
FuzzerInjectionPoint(10);
    return v11.match(v11);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
try { f0(); } catch (e) {}
FuzzerInjectionPoint(13);