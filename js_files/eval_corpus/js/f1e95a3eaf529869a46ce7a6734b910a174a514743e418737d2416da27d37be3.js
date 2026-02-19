
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    /TB(?<a>.)\k<a>abc|def|ghi(ab)\1[\cA](?:a{5,1000000}){3,1000000}/mudgy;
FuzzerInjectionPoint(3);
    /7[\cA](?<a>(?<b>(?<c>(?<d>.).).).)+/udgi;
FuzzerInjectionPoint(4);
    const v6 = Array(122);
FuzzerInjectionPoint(5);
    const v7 = v6.fill(f0);
FuzzerInjectionPoint(6);
    /TB(?<a>.)\k<a>abc|def|ghi(ab)\1[\cA](?:a{5,1000000}){3,1000000}/mudgy;
FuzzerInjectionPoint(7);
    const v9 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(8);
    const v11 = ({ __proto__: v6, ...v9 }).toLocaleString();
FuzzerInjectionPoint(9);
    v11.match(v11);
FuzzerInjectionPoint(10);
    return v7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
try { f0(); } catch (e) {}
FuzzerInjectionPoint(13);