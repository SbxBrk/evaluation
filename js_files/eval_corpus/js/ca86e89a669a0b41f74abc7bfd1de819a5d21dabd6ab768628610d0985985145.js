
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [Reflect,Reflect];
FuzzerInjectionPoint(2);
Reflect.preventExtensions(v1);
FuzzerInjectionPoint(3);
for (const v3 in v1) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);