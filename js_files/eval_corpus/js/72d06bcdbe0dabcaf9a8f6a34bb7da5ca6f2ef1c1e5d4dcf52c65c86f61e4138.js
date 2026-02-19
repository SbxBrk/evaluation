
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(122);
FuzzerInjectionPoint(2);
v3.fill(-2147483649);
FuzzerInjectionPoint(3);
const v5 = [-3.654701701760578e+307,-6.676344784431235e+307,-Infinity,1.0];
FuzzerInjectionPoint(4);
const v7 = ({ __proto__: v3, ...v5 }).toLocaleString();
FuzzerInjectionPoint(5);
const v8 = {};
FuzzerInjectionPoint(6);
v8.source = v7;
FuzzerInjectionPoint(7);
JSON.stringify(v8);
FuzzerInjectionPoint(8);