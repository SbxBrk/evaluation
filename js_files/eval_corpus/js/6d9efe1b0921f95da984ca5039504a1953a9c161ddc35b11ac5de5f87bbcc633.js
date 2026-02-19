
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(122);
FuzzerInjectionPoint(2);
const v4 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(3);
const v6 = ({ __proto__: v3, ...v4 }).toLocaleString(122, v4, v4);
FuzzerInjectionPoint(4);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(5);
    const v11 = a10.link();
FuzzerInjectionPoint(6);
    return { ...v11, [a10]: a9 };
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
JSON.parse(JSON.stringify(f7(f7, v6, "name")));
FuzzerInjectionPoint(9);