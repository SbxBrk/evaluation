
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    /a\b!/mugi;
FuzzerInjectionPoint(3);
    /((\xed\xa0\x80))\x02e(?<!)[x]/dy;
FuzzerInjectionPoint(4);
    /a{z}9[x](M0a{12,)*/dsg;
FuzzerInjectionPoint(5);
    const v7 = Array(122);
FuzzerInjectionPoint(6);
    v7.fill(f0);
FuzzerInjectionPoint(7);
    const v9 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(8);
    const v11 = ({ __proto__: v7, ...v9 }).toLocaleString();
FuzzerInjectionPoint(9);
    v11.match(v11);
FuzzerInjectionPoint(10);
    return v11;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
try { f0(); } catch (e) {}
FuzzerInjectionPoint(13);