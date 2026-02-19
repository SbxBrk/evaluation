
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(2637, { maxByteLength: 2147483648 });
FuzzerInjectionPoint(2);
const v6 = new BigUint64Array(v5);
FuzzerInjectionPoint(3);
const v8 = this.Float16Array;
FuzzerInjectionPoint(4);
try { v8.from(v6); } catch (e) {}
FuzzerInjectionPoint(5);