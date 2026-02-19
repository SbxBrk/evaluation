
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(7);

this.parseInt(v2);

const v5 = this.DisposableStack;

const v6 = new v5(v5, 7);

v6.dispose(v6, 7, Int32Array);