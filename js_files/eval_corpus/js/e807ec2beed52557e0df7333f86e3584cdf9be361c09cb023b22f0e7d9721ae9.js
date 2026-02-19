
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date();
FuzzerInjectionPoint(2);
v1.toLocaleString();
FuzzerInjectionPoint(3);
for (let i4 = 0; i4 < 4; i4++) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);