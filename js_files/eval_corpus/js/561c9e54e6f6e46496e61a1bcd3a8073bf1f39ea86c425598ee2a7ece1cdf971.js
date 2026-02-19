
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("63515").constructor;
FuzzerInjectionPoint(2);
const v2 = v1.fromCodePoint("63515");
FuzzerInjectionPoint(3);
const v7 = constructor(v1).Intl.Segmenter.constructor;
FuzzerInjectionPoint(4);
try { v7(v2); } catch (e) {}
FuzzerInjectionPoint(5);