
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = d8.test.FastCAPI;

const v3 = new t0();

const v7 = new Proxy(v3, {});

try { JSON.stringify(v7); } catch (e) {}