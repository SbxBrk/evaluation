
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 9452n == 9452n;
FuzzerInjectionPoint(2);
const v4 = constructor();
FuzzerInjectionPoint(3);
const v5 = v4.Intl;
FuzzerInjectionPoint(4);
let v6;
FuzzerInjectionPoint(5);
try { v6 = v5.ListFormat(v4); } catch (e) {}
FuzzerInjectionPoint(6);
const v7 = v5.NumberFormat;
FuzzerInjectionPoint(7);
v7(constructor, v1, v6, v7, v5).formatRange(v1, -712962336n);
FuzzerInjectionPoint(8);