
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(240, { maxByteLength: 240 });
FuzzerInjectionPoint(2);
const v6 = new BigUint64Array(v4);
FuzzerInjectionPoint(3);
const v9 = new Proxy(v6, {});
FuzzerInjectionPoint(4);
const v11 = new Proxy(v9, {});
FuzzerInjectionPoint(5);
try { v11.toString(); } catch (e) {}
FuzzerInjectionPoint(6);