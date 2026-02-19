
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.DisposableStack;

const v2 = new t0();

v2.move();

try { v2.defer(); } catch (e) {}