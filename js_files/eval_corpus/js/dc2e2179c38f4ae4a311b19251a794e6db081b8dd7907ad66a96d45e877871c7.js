
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array([0.13597504144352168,362893.86419158033,1000000000000.0,1.5341314517228832e+307,-2.0,842.3663192227602,-1.7976931348623157e+308]);
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(491);
FuzzerInjectionPoint(3);
const v7 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(4);
v7.set(v2);
FuzzerInjectionPoint(5);