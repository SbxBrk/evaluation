
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [3.8208391643736834e+307,9.703733696198321e+305,6.210015966428827,6.48849634617023e+307,460643.2141881932,0.0,1000000000000.0,-1.5019434326525168e+308,0.6794105307595202];
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
C2.toString = Symbol;
FuzzerInjectionPoint(5);
C2.toString(v1);