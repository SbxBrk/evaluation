
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.43080280613448185,-1000000000000.0,1.7562777868327176e+308,0.618884963064539,1.0,1000000000.0,990.3120201156489,0.038036534695564006];
FuzzerInjectionPoint(2);
const t0 = true.constructor;
FuzzerInjectionPoint(3);
const v4 = new t0("toTimeString");
FuzzerInjectionPoint(4);
v4.toJSON = v0;
FuzzerInjectionPoint(5);
JSON.stringify(v4);
FuzzerInjectionPoint(6);