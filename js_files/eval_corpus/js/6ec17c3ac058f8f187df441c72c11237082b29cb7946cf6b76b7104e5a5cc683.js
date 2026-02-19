
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([3.8791712270092944,-5.412850989376037,1.7976931348623157e+308,3.0,NaN,-Infinity]).toLocaleString();
FuzzerInjectionPoint(2);
try { Map.groupBy(v1, eval); } catch (e) {}
FuzzerInjectionPoint(3);