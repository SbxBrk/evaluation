
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
for (let v1 = 0; v1 < 10; v1++) {
FuzzerInjectionPoint(3);
    v0["p" + v1] = v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = d8.serializer;
FuzzerInjectionPoint(6);
const t5 = v5.serialize;
FuzzerInjectionPoint(7);
v5.deserialize(t5(v0));
FuzzerInjectionPoint(8);