
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float64Array(Float64Array, Float64Array);
FuzzerInjectionPoint(2);
const v3 = { [Int16Array]: v1 };
FuzzerInjectionPoint(3);
const v5 = d8.serializer;
FuzzerInjectionPoint(4);
const t3 = v5.serialize;
FuzzerInjectionPoint(5);
v5.deserialize(t3(v3));
FuzzerInjectionPoint(6);