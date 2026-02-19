
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    const v5 = Array(122);
FuzzerInjectionPoint(6);
    const v6 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(7);
    const v7 = { __proto__: v5, ...v6 };
FuzzerInjectionPoint(8);
    return v7.toLocaleString(f2, Array, f2, v7.unshift(1073741825));
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1.valueOf = f2;
FuzzerInjectionPoint(11);
new Date(f1);
FuzzerInjectionPoint(12);