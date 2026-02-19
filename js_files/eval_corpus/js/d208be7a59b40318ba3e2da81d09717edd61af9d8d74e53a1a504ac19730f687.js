
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(122);
FuzzerInjectionPoint(2);
const v3 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(3);
const v5 = ({ __proto__: v2, ...v3 }).toLocaleString();
FuzzerInjectionPoint(4);
const v6 = {};
FuzzerInjectionPoint(5);
v6.toJSON = v5;
FuzzerInjectionPoint(6);
const v7 = [v6,v6,v2];
FuzzerInjectionPoint(7);
function f9() {
FuzzerInjectionPoint(8);
    return v2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
JSON.parse(JSON.stringify(v7), f9);
FuzzerInjectionPoint(11);