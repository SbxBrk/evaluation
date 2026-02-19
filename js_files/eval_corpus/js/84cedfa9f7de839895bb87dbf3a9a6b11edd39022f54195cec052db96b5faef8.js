
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -9223372036854775808n;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const v7 = constructor(v0, v0, v0--, constructor, constructor).Intl.NumberFormat;
FuzzerInjectionPoint(4);
v7(v7, -1073741824n, v0).formatRange(v0, -1073741824n);
FuzzerInjectionPoint(5);