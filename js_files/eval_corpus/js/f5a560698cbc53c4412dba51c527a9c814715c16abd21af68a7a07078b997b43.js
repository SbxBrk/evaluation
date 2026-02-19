
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint16Array(268435439);
FuzzerInjectionPoint(2);
const v5 = new Uint32Array(10);
FuzzerInjectionPoint(3);
const v8 = JSON.stringify(v5);
FuzzerInjectionPoint(4);
try { JSON.parse(v8, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(5);