
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
const v4 = new Uint32Array(518);
FuzzerInjectionPoint(3);
const v6 = [BigInt64Array];
FuzzerInjectionPoint(4);
Reflect.apply(v1.join, v4, v6).normalize();
FuzzerInjectionPoint(5);