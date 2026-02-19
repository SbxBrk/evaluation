
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
`;
FuzzerInjectionPoint(3);
const v4 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(4);
const v5 = v4(constructor, v4);
FuzzerInjectionPoint(5);
try { v5.formatRange(constructor, v0); } catch (e) {}
FuzzerInjectionPoint(6);