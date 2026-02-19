
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();
FuzzerInjectionPoint(2);
const v3 = v1.Intl.Locale;
FuzzerInjectionPoint(3);
const v4 = v3.prototype;
FuzzerInjectionPoint(4);
try { v4.getTextInfo(constructor, v3, v1, v1, constructor); } catch (e) {}
FuzzerInjectionPoint(5);