
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(512);
FuzzerInjectionPoint(2);
for (const v3 in v2) {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = Array(17601);
FuzzerInjectionPoint(5);
v7.c = v7;
FuzzerInjectionPoint(6);
v7.fill(-2.220446049250313e-16);
FuzzerInjectionPoint(7);
JSON.stringify(v7);
FuzzerInjectionPoint(8);