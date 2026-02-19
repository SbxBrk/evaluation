
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(3021);

try { BigUint64Array.from(v2); } catch (e) {}

const v6 = this.DisposableStack;

new v6(Int32Array, v6, Int32Array, 3021);