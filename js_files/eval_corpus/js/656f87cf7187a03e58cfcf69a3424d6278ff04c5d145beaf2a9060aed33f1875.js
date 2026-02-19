
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object.defineProperty(Date, 0, { writable: true, enumerable: true, value: -4294967297n });
FuzzerInjectionPoint(2);
const v6 = new SharedArrayBuffer(106, { maxByteLength: 65536 });
FuzzerInjectionPoint(3);
const v8 = new BigUint64Array(v6);
FuzzerInjectionPoint(4);
try { v8.set(Date); } catch (e) {}
FuzzerInjectionPoint(5);