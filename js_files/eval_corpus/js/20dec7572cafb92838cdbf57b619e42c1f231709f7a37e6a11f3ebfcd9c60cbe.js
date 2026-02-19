
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1000000000.0,-692838.3731414885,2.0,-0.4606349426408123,Infinity,5.235551233029046e+307,4.0,-4.0];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    if (!(v1 < f2)) {
FuzzerInjectionPoint(4);
        f2 & 2.0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return v1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);