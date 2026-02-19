
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array([Infinity,0.4761088559953277,1.775746044000269e+308,-5.0,121.20958743215851]);
FuzzerInjectionPoint(2);
new Uint8ClampedArray(v2);
FuzzerInjectionPoint(3);