
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1073741824,9223372036854775807,-12,-555332803,8,-2147483648,-38580,2147483649,-57776];
FuzzerInjectionPoint(2);
v0[0] = v0;
FuzzerInjectionPoint(3);
new Uint32Array(v0);
FuzzerInjectionPoint(4);