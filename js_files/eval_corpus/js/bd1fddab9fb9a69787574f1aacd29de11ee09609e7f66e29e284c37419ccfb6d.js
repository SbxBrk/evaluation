
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.Intl;

try { v2.supportedValuesOf(3447); } catch (e) {}

const t2 = this.DisposableStack;

const v5 = new t2();

v5.dispose(v2, 3447, v5.use(v5));