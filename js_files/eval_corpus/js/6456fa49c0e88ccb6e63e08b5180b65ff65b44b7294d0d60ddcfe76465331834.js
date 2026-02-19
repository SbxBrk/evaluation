
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([-1.7976931348623157e+308,-5.0,-1.0210761528173322e+308,1.7976931348623157e+308,-6.652561934758766e+307,Infinity,448.71442399249327,3.0,-1000000000000.0,5.0]).keys();
FuzzerInjectionPoint(2);
try { v1.drop(v1); } catch (e) {}
FuzzerInjectionPoint(3);