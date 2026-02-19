
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.createExternalizableString;

let v3;

try { v3 = v2(null, v2, null); } catch (e) {}

const v4 = this.DisposableStack;

const v5 = new v4(v4, v3, v2);

v5.use(null);