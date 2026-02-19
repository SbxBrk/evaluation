
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v3 = {};
FuzzerInjectionPoint(3);
v3.get = v0;
FuzzerInjectionPoint(4);
Proxy.maxByteLength = v0;
FuzzerInjectionPoint(5);
const v5 = new Proxy(SharedArrayBuffer, v3);
FuzzerInjectionPoint(6);
try { new v5(6, Proxy); } catch (e) {}
FuzzerInjectionPoint(7);