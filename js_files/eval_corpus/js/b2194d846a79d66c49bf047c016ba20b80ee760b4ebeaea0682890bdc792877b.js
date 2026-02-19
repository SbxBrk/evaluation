
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v4 = Array(122);
FuzzerInjectionPoint(3);
    const v7 = [0.3404125515056595,-801.8990533487378,a1];
FuzzerInjectionPoint(4);
    v4.fill(f0);
FuzzerInjectionPoint(5);
    const v9 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(6);
    ({ __proto__: v4, ...v9 }).toLocaleString().replace(v7);
FuzzerInjectionPoint(7);
    return 0.3404125515056595;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0);
FuzzerInjectionPoint(10);