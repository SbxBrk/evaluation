
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(2018, { maxByteLength: 536870912 });
FuzzerInjectionPoint(2);
try { new Float64Array(v4, 2018); } catch (e) {}
FuzzerInjectionPoint(3);