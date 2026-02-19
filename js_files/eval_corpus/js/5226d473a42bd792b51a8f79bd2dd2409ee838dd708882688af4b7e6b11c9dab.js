
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor(constructor, constructor, constructor).Intl;
FuzzerInjectionPoint(2);
const v4 = v2.DateTimeFormat.prototype;
FuzzerInjectionPoint(3);
try { v4.formatToParts(v4, v4, v2, constructor, v4); } catch (e) {}
FuzzerInjectionPoint(4);