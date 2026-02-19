
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = Array(false);
FuzzerInjectionPoint(2);
Object.defineProperty(v4, 1485219502, { value: -2.220446049250313e-16 });
FuzzerInjectionPoint(3);
v4.fill(false, 247, Float64Array);
FuzzerInjectionPoint(4);