
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    16 instanceof undefined;
FuzzerInjectionPoint(3);
} catch(e3) {
FuzzerInjectionPoint(4);
    const v5 = d8.serializer;
FuzzerInjectionPoint(5);
    const t4 = v5.serialize;
FuzzerInjectionPoint(6);
    v5.deserialize(t4(e3));
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);