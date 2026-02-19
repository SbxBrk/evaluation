
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -34682;
FuzzerInjectionPoint(2);
const v4 = new Int8Array(2252);
FuzzerInjectionPoint(3);
for (const v5 in v4) {
FuzzerInjectionPoint(4);
    v4.lastIndexOf(v0);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v0 = 4;
FuzzerInjectionPoint(7);