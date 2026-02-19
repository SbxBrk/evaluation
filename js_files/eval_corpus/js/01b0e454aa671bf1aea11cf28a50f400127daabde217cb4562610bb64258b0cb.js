
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [5201,536870912];
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
    const v2 = new BigUint64Array();
FuzzerInjectionPoint(4);
    v2[512] = v0;
FuzzerInjectionPoint(5);
} catch(e3) {
FuzzerInjectionPoint(6);
    const v5 = d8.serializer;
FuzzerInjectionPoint(7);
    const t6 = v5.serialize;
FuzzerInjectionPoint(8);
    v5.deserialize(t6(e3));
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);