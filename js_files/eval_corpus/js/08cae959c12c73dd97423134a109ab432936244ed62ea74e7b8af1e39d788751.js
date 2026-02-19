
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1() {
FuzzerInjectionPoint(5);
    const v4 = Array(122);
FuzzerInjectionPoint(6);
    const v5 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(7);
    return ({ __proto__: v4, ...v5 }).toLocaleString();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0.valueOf = f1;
FuzzerInjectionPoint(10);
new Date(f0);
FuzzerInjectionPoint(11);