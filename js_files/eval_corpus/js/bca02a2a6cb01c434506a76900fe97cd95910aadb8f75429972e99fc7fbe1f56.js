
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Proxy(BigInt64Array, {});
FuzzerInjectionPoint(2);
const t1 = { __proto__: v3 };
FuzzerInjectionPoint(3);
t1.a = Uint8ClampedArray;
FuzzerInjectionPoint(4);