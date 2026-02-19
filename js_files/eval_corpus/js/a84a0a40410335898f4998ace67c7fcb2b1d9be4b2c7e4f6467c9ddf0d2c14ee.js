
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(constructor, constructor, Float64Array, 4.0, constructor);
FuzzerInjectionPoint(2);
v3.hours = Float64Array;
FuzzerInjectionPoint(3);
const v5 = v3.Intl.DurationFormat;
FuzzerInjectionPoint(4);
try { new v5(4.0, v3); } catch (e) {}
FuzzerInjectionPoint(5);