
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const t1 = "keys";
FuzzerInjectionPoint(3);
    t1.__proto__ = WeakSet;
FuzzerInjectionPoint(4);
    return [-3099.587885988294,-5.79158585074137,0.5918680702985003,5.0,-329942.55708535353,-1.4076504067982543e+308,-594655.5712312609,-0.0,0.0,0.7815001203468217] in [-1.4311068079406039e+308,0.9392473676366538,-1000000000.0,0.9265423972928749,1.0,39286.89608734031,3.0,-4.0,0.0];
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
%PrepareFunctionForOptimization(f2);
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);