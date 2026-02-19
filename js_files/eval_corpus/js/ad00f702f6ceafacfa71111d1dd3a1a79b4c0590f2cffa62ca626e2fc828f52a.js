
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor(constructor, constructor);
FuzzerInjectionPoint(2);
const v2 = v1.Intl;
FuzzerInjectionPoint(3);
const v3 = v2.ListFormat;
FuzzerInjectionPoint(4);
const v4 = v3.prototype;
FuzzerInjectionPoint(5);
let v5;
FuzzerInjectionPoint(6);
try { v5 = v4.resolvedOptions(); } catch (e) {}
FuzzerInjectionPoint(7);
const v6 = new v3(v5, v1, v3, v2, v1);
FuzzerInjectionPoint(8);
v6.b = v6;
FuzzerInjectionPoint(9);