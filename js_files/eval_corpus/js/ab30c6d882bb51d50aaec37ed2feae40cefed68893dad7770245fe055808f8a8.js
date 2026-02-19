
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    return ([-3099.587885988294,-5.79158585074137,0.5918680702985003,5.0,-329942.55708535353,-1.4076504067982543e+308,-594655.5712312609,-0.0,0.0,0.7815001203468217]).unshift(C0);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);
%PrepareFunctionForOptimization(f1);
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(9);
f1();