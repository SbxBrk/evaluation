
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().AsyncDisposableStack;

const v4 = new t0();

const v5 = v4.adopt;

try { v5.apply(-190116074); } catch (e) {}