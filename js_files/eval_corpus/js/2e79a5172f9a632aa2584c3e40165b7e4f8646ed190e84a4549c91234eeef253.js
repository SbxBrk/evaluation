
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();
FuzzerInjectionPoint(2);
Object.defineProperty(v2, 3, { writable: true, configurable: true, enumerable: true, value: -544289.3490274125 });
FuzzerInjectionPoint(3);
const v5 = new SharedArrayBuffer(1205);
FuzzerInjectionPoint(4);
const v7 = new Int8Array(v5);
FuzzerInjectionPoint(5);
v7.set(v2);
FuzzerInjectionPoint(6);