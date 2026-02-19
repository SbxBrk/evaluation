
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    /\8Ou/i;
FuzzerInjectionPoint(3);
    const v5 = Array(122);
FuzzerInjectionPoint(4);
    const v6 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(5);
    const v7 = { __proto__: v5, ...v6 };
FuzzerInjectionPoint(6);
    v7[51] = f1;
FuzzerInjectionPoint(7);
    const v8 = v7.toLocaleString();
FuzzerInjectionPoint(8);
    v8.match(v8);
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
try { f1(); } catch (e) {}
FuzzerInjectionPoint(12);