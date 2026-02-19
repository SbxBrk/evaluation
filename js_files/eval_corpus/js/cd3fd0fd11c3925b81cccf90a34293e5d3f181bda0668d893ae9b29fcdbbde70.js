
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    growable(growable);
FuzzerInjectionPoint(3);
} catch(e2) {
FuzzerInjectionPoint(4);
    const v4 = d8.serializer;
FuzzerInjectionPoint(5);
    const t4 = v4.serialize;
FuzzerInjectionPoint(6);
    v4.deserialize(t4(e2));
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);