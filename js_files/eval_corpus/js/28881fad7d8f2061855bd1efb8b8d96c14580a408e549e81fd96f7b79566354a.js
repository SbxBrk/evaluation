
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(1);
FuzzerInjectionPoint(2);
const v5 = new Uint32Array(518);
FuzzerInjectionPoint(3);
const v6 = 1 + BigInt64Array;
FuzzerInjectionPoint(4);
Reflect.set(Reflect, v6, v6);
FuzzerInjectionPoint(5);
const v9 = [v6];
FuzzerInjectionPoint(6);
Reflect.apply(v2.join, v5, v9);
FuzzerInjectionPoint(7);