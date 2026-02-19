
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1073741824,3,1,10,-2147483649,4294967297,8,-14,-1];
FuzzerInjectionPoint(2);
const v1 = [-1000000000.0,-692838.3731414885,2.0,-0.4606349426408123,Infinity,5.235551233029046e+307,4.0,-4.0];
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    const v3 = v1 < f2;
FuzzerInjectionPoint(5);
    v0[v3] = v1;
FuzzerInjectionPoint(6);
    if (!v3) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);