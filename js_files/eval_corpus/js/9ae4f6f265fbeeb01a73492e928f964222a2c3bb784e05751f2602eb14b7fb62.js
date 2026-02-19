
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 2004606699n;
FuzzerInjectionPoint(2);
const v3 = new Uint32Array(1754);
FuzzerInjectionPoint(3);
for (const v4 in v3) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1 **= 65536n;
FuzzerInjectionPoint(6);