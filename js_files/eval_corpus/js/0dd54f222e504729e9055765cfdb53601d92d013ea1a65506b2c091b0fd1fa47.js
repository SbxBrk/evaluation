
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return ([268435456,1029167494,268435456,-1,-5163,1000]).indexOf();
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = f0(f0());
FuzzerInjectionPoint(5);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(6);
f0(v5);
FuzzerInjectionPoint(7);