
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Proxy(Int8Array, {});
FuzzerInjectionPoint(2);
Object.defineProperty(v3, 536870888, { enumerable: true, value: v3 });
FuzzerInjectionPoint(3);