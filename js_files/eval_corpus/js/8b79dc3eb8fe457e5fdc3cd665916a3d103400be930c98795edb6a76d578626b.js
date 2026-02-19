
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = (-Infinity).toLocaleString();
FuzzerInjectionPoint(2);
const v4 = constructor();
FuzzerInjectionPoint(3);
const t2 = v4.Intl.NumberFormat;
FuzzerInjectionPoint(4);
const v7 = t2(Int32Array, Int32Array, v4, Int32Array);
FuzzerInjectionPoint(5);
try { v7.formatRange(v2, Int32Array); } catch (e) {}
FuzzerInjectionPoint(6);