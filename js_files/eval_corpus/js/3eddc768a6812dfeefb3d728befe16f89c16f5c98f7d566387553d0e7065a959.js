
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [Infinity,0.4761088559953277,1.775746044000269e+308,-5.0,121.20958743215851];
FuzzerInjectionPoint(2);
v1.numberingSystem = v1;
FuzzerInjectionPoint(3);
try { v1.toLocaleString("object", v1); } catch (e) {}
FuzzerInjectionPoint(4);