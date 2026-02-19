
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Proxy(Int16Array, {});
FuzzerInjectionPoint(2);
v3.d = v3;
FuzzerInjectionPoint(3);
for (const v4 in v3) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);