
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigUint64Array();
FuzzerInjectionPoint(2);
const v2 = {};
FuzzerInjectionPoint(3);
Object.defineProperty(v2, "maxByteLength", { configurable: true, enumerable: true, value: v1 });
FuzzerInjectionPoint(4);
const v4 = d8.serializer;
FuzzerInjectionPoint(5);
const t4 = v4.serialize;
FuzzerInjectionPoint(6);
v4.deserialize(t4(v2));
FuzzerInjectionPoint(7);