
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(Array);
FuzzerInjectionPoint(2);
Object.defineProperty(v3, 2977, { writable: true, value: Uint16Array });
FuzzerInjectionPoint(3);
v3.fill(Uint16Array);
FuzzerInjectionPoint(4);
const v6 = new Proxy(v3, WeakSet);
FuzzerInjectionPoint(5);
v6.concat(v3);
FuzzerInjectionPoint(6);