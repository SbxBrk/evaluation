
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(122);
FuzzerInjectionPoint(2);
const v4 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(3);
const v6 = ({ __proto__: v3, ...v4 }).toLocaleString();
FuzzerInjectionPoint(4);
function F7() {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = new F7();
FuzzerInjectionPoint(8);
v9.toJSON = v6;
FuzzerInjectionPoint(9);
const v10 = { [F7]: "Znc" };
FuzzerInjectionPoint(10);
JSON.parse(JSON.stringify([v10,v10,v9]));
FuzzerInjectionPoint(11);