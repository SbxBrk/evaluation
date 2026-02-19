
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(65535);

const v4 = ("-23007").replace("-23007", v2);

const v7 = /P\u0060*/usgiy.constructor.escape(v4);

gc();

try { v7(); } catch (e) {}