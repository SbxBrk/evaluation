
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-4.0,0.9072494383941851,-Infinity,-2.0,1000000000000.0,2.0,-91.94682576822208,-Infinity,1000000000000.0];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    return a3 !== a2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1(v0, f1);
FuzzerInjectionPoint(6);
%PrepareFunctionForOptimization(f1);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1(f1, f1);
FuzzerInjectionPoint(9);