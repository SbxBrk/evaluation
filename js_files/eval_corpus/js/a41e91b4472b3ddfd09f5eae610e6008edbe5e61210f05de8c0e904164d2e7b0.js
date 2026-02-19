
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Array();
FuzzerInjectionPoint(3);
    v5[110] = f1;
FuzzerInjectionPoint(4);
    const v6 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(5);
    const v8 = ({ __proto__: v5, ...v6 }).toLocaleString();
FuzzerInjectionPoint(6);
    const v9 = Array(122);
FuzzerInjectionPoint(7);
    v9[39] = v8;
FuzzerInjectionPoint(8);
    v9[73] = v9;
FuzzerInjectionPoint(9);
    ({ __proto__: v9 }).toLocaleString().includes(v9);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);