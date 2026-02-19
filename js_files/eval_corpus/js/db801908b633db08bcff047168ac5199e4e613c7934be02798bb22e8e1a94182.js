
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = { maxByteLength: 1073741824 };
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v4 = d8.serializer;
FuzzerInjectionPoint(4);
    const t3 = v4.serialize;
FuzzerInjectionPoint(5);
    const v6 = t3(v1);
FuzzerInjectionPoint(6);
    v4.deserialize(v6);
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);