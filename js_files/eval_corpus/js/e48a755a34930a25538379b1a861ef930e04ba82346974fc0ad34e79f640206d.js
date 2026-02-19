
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v3 = Array(122);
FuzzerInjectionPoint(4);
const v4 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(5);
const v6 = ({ __proto__: v3, ...v4 }).toLocaleString();
FuzzerInjectionPoint(6);
v6.concat(C0).localeCompare(v6);