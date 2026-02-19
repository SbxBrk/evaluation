
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [Infinity,0.4761088559953277,1.775746044000269e+308,-5.0,121.20958743215851];
FuzzerInjectionPoint(2);
const v1 = v0.flat();
FuzzerInjectionPoint(3);
const v3 = new Uint8ClampedArray(v0, v1);
FuzzerInjectionPoint(4);
const t3 = v3.constructor;
FuzzerInjectionPoint(5);
new t3(v1);
FuzzerInjectionPoint(6);