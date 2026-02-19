
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [7.03123511528578e+307,1e-15,1000.0,-1000000.0,1.6968460674165255e+308,-2.2250738585072014e-308,-2.0];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    v0[257] &= 0;
FuzzerInjectionPoint(4);
    ({}).constructor.freeze(v0);
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v6 = f1();
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(v6);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);