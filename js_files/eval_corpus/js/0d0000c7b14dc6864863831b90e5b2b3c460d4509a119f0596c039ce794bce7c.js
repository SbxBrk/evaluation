
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        const v5 = Array(122);
FuzzerInjectionPoint(4);
        v5.fill(f1);
FuzzerInjectionPoint(5);
        const v7 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(6);
        const v8 = { __proto__: v5, ...v7 };
FuzzerInjectionPoint(7);
        v8.toLocaleString(a2, v0, a2, v8, v0).split(v0);
FuzzerInjectionPoint(8);
        return f1;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f1(v0);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);