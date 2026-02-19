
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [6,6,6];
FuzzerInjectionPoint(2);
v2[6] = 6;
FuzzerInjectionPoint(3);
Reflect.preventExtensions(v2);
FuzzerInjectionPoint(4);
for (const v4 in v2) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);