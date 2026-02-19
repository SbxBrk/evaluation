
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v4 = Array(122);
FuzzerInjectionPoint(3);
    v4.fill(f0);
FuzzerInjectionPoint(4);
    const v6 = /((x)(x)(x)\4*)/miy;
FuzzerInjectionPoint(5);
    const v7 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(6);
    const v8 = { __proto__: v4, ...v7 };
FuzzerInjectionPoint(7);
    const v9 = v8.toLocaleString(Array, v6, v8, f0, v6);
FuzzerInjectionPoint(8);
    v9.match(v9);
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
try { f0(f0); } catch (e) {}
FuzzerInjectionPoint(12);