
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.6854239825793734e+307,80.64600120192381,-2.220446049250313e-16,-2.0,-2.3979238314543956,-101408.13871766173,0.7624437864169005,0.05121752369009258,1000000.0];
FuzzerInjectionPoint(2);
let v1 = -1.3553430192061268e+308;
FuzzerInjectionPoint(3);
[v1] = v0;
FuzzerInjectionPoint(4);
JSON.parse(v1);
FuzzerInjectionPoint(5);