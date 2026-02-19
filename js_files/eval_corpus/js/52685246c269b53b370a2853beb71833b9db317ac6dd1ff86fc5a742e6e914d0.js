
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v5 = Array(122);
FuzzerInjectionPoint(3);
    v5.fill(f1);
FuzzerInjectionPoint(4);
    const v7 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(5);
    ({ __proto__: v5, ...v7 }).toLocaleString().split(2507, 122);
FuzzerInjectionPoint(6);
    return 2507;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1(f1);
FuzzerInjectionPoint(9);