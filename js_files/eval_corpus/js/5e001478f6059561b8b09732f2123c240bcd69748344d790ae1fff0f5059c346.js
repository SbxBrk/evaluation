
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(122);
FuzzerInjectionPoint(2);
const v3 = [Infinity,-5.0,1.2235721105759403,-2.220446049250313e-16];
FuzzerInjectionPoint(3);
const v5 = ({ __proto__: v2, ...v3 }).toLocaleString();
FuzzerInjectionPoint(4);
const v7 = constructor();
FuzzerInjectionPoint(5);
const v9 = v7.Intl.ListFormat;
FuzzerInjectionPoint(6);
const v10 = new v9(v9, v7);
FuzzerInjectionPoint(7);
v10.format(v5);
FuzzerInjectionPoint(8);