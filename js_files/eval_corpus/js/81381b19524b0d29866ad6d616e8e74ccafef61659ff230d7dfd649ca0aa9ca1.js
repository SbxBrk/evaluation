
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.URIError;
FuzzerInjectionPoint(2);
const v2 = t0();
FuzzerInjectionPoint(3);
const v3 = { 10000: v2 };
FuzzerInjectionPoint(4);
const v5 = d8.serializer;
FuzzerInjectionPoint(5);
const t4 = v5.serialize;
FuzzerInjectionPoint(6);
v5.deserialize(t4(v3));
FuzzerInjectionPoint(7);