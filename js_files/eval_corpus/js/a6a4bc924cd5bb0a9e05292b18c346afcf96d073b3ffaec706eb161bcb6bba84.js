
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Proxy(Array, {});
FuzzerInjectionPoint(2);
const v5 = Array.fromAsync();
FuzzerInjectionPoint(3);
const t2 = v5.constructor;
FuzzerInjectionPoint(4);
new t2(v3);
FuzzerInjectionPoint(5);
v5.then(Uint8Array, Array);
FuzzerInjectionPoint(6);