
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    growable(growable, growable, growable);
FuzzerInjectionPoint(3);
} catch(e2) {
FuzzerInjectionPoint(4);
    e2.stack = e2;
FuzzerInjectionPoint(5);
    const v4 = d8.serializer;
FuzzerInjectionPoint(6);
    const t5 = v4.serialize;
FuzzerInjectionPoint(7);
    v4.deserialize(t5(e2));
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);