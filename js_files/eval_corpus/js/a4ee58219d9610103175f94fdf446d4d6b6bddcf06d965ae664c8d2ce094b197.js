
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(65535);

v2.join();

const v5 = ("-23007").replace("-23007", v2);

/P\u0060*/usgiy.constructor.escape(v5).valueOf();

gc();