
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array();
FuzzerInjectionPoint(2);
const v5 = new Uint32Array(518);
FuzzerInjectionPoint(3);
Object.defineProperty(v5, 5, { writable: true, enumerable: true, value: Uint32Array });
FuzzerInjectionPoint(4);
const v8 = [1 + BigInt64Array];
FuzzerInjectionPoint(5);
Reflect.apply(v2.join, v5, v8);
FuzzerInjectionPoint(6);