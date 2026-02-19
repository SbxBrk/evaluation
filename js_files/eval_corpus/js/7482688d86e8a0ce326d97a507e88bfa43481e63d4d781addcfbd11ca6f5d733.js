
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1000000.0,0.24853024649201982,1.0,772980.2644160108,256.6062260287815,0.7799848159053651,2.0,0.17058632704467103,0.0];

const t0 = d8.test.FastCAPI;

const v5 = new t0();

v5.clamp_compare_u64(v1, 15);