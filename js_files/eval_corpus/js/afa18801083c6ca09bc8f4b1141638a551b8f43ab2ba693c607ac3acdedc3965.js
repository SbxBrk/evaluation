
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(constructor, constructor, 1227);
FuzzerInjectionPoint(2);
v3.microsecondsDisplay = 1227;
FuzzerInjectionPoint(3);
const v5 = v3.Intl.DurationFormat;
FuzzerInjectionPoint(4);
try { new v5(4.0, v3); } catch (e) {}
FuzzerInjectionPoint(5);