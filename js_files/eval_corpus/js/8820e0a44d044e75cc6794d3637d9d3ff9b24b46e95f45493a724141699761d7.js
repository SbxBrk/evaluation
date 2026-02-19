
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(159, { maxByteLength: "4294967297" });
FuzzerInjectionPoint(2);
const v6 = new Int16Array(v4);
FuzzerInjectionPoint(3);
const v8 = ({}).constructor;
FuzzerInjectionPoint(4);
try { v8.freeze(v6); } catch (e) {}
FuzzerInjectionPoint(5);