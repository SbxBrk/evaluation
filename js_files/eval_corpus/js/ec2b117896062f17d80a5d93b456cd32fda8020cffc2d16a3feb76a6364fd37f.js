
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(2637, { maxByteLength: 2147483648 });
FuzzerInjectionPoint(2);
const v7 = new BigUint64Array(v5);
FuzzerInjectionPoint(3);
gc();
FuzzerInjectionPoint(4);
2637 || 127;
FuzzerInjectionPoint(5);
for (let v12 = 0; v12 < 10; v12++) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
try { Float32Array.from(v7); } catch (e) {}
FuzzerInjectionPoint(8);