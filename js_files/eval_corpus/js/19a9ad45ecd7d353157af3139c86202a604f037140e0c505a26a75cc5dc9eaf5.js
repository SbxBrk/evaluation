
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.DisposableStack;

const v2 = new v1();

v2.move();

try { v2.adopt(v1, v1, v1); } catch (e) {}