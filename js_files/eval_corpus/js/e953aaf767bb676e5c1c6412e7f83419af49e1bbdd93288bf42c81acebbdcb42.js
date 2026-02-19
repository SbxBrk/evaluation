
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v4 = Array(122);
FuzzerInjectionPoint(3);
    /[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]*/mudsgi;
FuzzerInjectionPoint(4);
    v4.fill(f0);
FuzzerInjectionPoint(5);
    const v7 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(6);
    const v8 = { __proto__: v4, ...v7 };
FuzzerInjectionPoint(7);
    const v9 = v8.toLocaleString(a1, v7, v8, v8, v8);
FuzzerInjectionPoint(8);
    return v9.match(v9);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
try { f0(f0); } catch (e) {}
FuzzerInjectionPoint(11);