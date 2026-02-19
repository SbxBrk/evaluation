
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(536870889, { maxByteLength: 536870889 });
FuzzerInjectionPoint(2);
const v5 = new Int16Array(v3);
FuzzerInjectionPoint(3);
const v7 = ({}).constructor;
FuzzerInjectionPoint(4);
try { v7.keys(v5); } catch (e) {}
FuzzerInjectionPoint(5);