
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = (13n).constructor;
FuzzerInjectionPoint(2);
const v2 = [-179.8997838774976,-1e-15,0.5319390361255258,556868.8326160884,-1000.0,2.220446049250313e-16,1000000000000.0,485343.5487890332,1.7976931348623157e+308];
FuzzerInjectionPoint(3);
try { v2.sort(v1); } catch (e) {}
FuzzerInjectionPoint(4);