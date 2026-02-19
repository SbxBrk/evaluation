
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
const t1 = constructor(v1, "0X0i", "0X0i", "0X0i").Intl.NumberFormat;
FuzzerInjectionPoint(3);
const v6 = t1();
FuzzerInjectionPoint(4);
try { v6.formatRange("0X0i", v1); } catch (e) {}
FuzzerInjectionPoint(5);