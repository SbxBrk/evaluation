
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(122);
FuzzerInjectionPoint(2);
const v3 = [-3.654701701760578e+307,-6.676344784431235e+307,-Infinity,1.0];
FuzzerInjectionPoint(3);
const v5 = ({ __proto__: v2, ...v3 }).toLocaleString(Array, v3, v2, v3);
FuzzerInjectionPoint(4);
const v6 = {};
FuzzerInjectionPoint(5);
v6.source = v5;
FuzzerInjectionPoint(6);
JSON.stringify([v6,v6]);
FuzzerInjectionPoint(7);