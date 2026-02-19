
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(3, { maxByteLength: 268435439 });
FuzzerInjectionPoint(2);
const v6 = new BigInt64Array(v4);
FuzzerInjectionPoint(3);
const v7 = { 3557950559: v6 };
FuzzerInjectionPoint(4);
const v9 = d8.serializer;
FuzzerInjectionPoint(5);
const t4 = v9.serialize;
FuzzerInjectionPoint(6);
v9.deserialize(t4(v7));
FuzzerInjectionPoint(7);