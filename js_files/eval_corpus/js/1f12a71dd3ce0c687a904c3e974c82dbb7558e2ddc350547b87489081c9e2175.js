
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(1.7976931348623157e+308, 1.7976931348623157e+308, constructor);
FuzzerInjectionPoint(2);
v3.style = 1.7976931348623157e+308;
FuzzerInjectionPoint(3);
const v5 = v3.Intl.DurationFormat;
FuzzerInjectionPoint(4);
try { new v5(4.0, v3); } catch (e) {}
FuzzerInjectionPoint(5);