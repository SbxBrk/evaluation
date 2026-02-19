
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5(a6) {
FuzzerInjectionPoint(5);
    /[[\d-z]]/i;
FuzzerInjectionPoint(6);
    const v9 = Array(122, 122, F0, 122);
FuzzerInjectionPoint(7);
    const v10 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(8);
    const v11 = { __proto__: v9, ...v10 };
FuzzerInjectionPoint(9);
    v11[1] = f5;
FuzzerInjectionPoint(10);
    const v12 = v11.toLocaleString();
FuzzerInjectionPoint(11);
    v12.match(v12);
FuzzerInjectionPoint(12);
    return f5;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
try { f5(); } catch (e) {}
FuzzerInjectionPoint(15);