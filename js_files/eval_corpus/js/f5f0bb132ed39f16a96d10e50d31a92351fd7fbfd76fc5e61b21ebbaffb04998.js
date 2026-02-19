
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.DisposableStack;

const v2 = v1.prototype;

try { v2.use(v2, this, v2, v1, this); } catch (e) {}