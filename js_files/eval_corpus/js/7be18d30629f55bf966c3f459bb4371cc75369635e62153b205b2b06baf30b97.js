
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(237, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(2);
const v6 = new Int16Array(v5);
FuzzerInjectionPoint(3);
Object.defineProperty(v6, "constructor", { value: Uint16Array });
FuzzerInjectionPoint(4);
v6.slice();
FuzzerInjectionPoint(5);