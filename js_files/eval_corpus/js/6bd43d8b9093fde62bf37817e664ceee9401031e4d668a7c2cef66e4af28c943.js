
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [WeakSet];
FuzzerInjectionPoint(2);
v1.pop();
FuzzerInjectionPoint(3);
for (const v6 in ({}).constructor.freeze(v1)) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);