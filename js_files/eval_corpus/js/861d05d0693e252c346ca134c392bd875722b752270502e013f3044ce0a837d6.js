
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-2.220446049250313e-16,2.9837955332895643,-2.2250738585072014e-308];
FuzzerInjectionPoint(2);
v1.fill();
FuzzerInjectionPoint(3);
const v5 = new BigInt64Array(1000);
FuzzerInjectionPoint(4);
v5.set(v1.join(1073741825));
FuzzerInjectionPoint(5);
v5.toSorted();
FuzzerInjectionPoint(6);