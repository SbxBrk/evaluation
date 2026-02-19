
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakSet();
FuzzerInjectionPoint(2);
for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
    gc();
FuzzerInjectionPoint(4);
    const v5 = v1.add(v1);
FuzzerInjectionPoint(5);
    v5.delete(v5);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);