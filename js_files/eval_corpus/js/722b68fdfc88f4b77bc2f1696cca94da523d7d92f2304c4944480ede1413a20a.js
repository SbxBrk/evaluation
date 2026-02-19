
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8ClampedArray(1073741825);
FuzzerInjectionPoint(2);
for (const v4 in this) {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);