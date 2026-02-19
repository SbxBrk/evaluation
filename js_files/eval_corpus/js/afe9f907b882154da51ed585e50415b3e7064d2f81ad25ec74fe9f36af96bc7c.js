
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakMap();
FuzzerInjectionPoint(2);
v1.set(v1);
FuzzerInjectionPoint(3);
for (const v4 of "execution") {
FuzzerInjectionPoint(4);
    gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);