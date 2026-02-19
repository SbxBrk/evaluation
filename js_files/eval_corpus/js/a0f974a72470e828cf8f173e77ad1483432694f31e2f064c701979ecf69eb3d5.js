
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(10142);
FuzzerInjectionPoint(2);
const v4 = { 3585055372: "128", ...v2 };
FuzzerInjectionPoint(3);
d8.serializer.serialize(v4);
FuzzerInjectionPoint(4);