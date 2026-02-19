
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("number").codePointAt("number");

const t0 = d8.test.FastCAPI;

const v5 = new t0();

try { v5.pass_pointer(v1); } catch (e) {}