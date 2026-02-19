
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v1 = f0();
FuzzerInjectionPoint(4);
const v2 = [-1000000000.0,-692838.3731414885,2.0,-0.4606349426408123,Infinity,5.235551233029046e+307,4.0,-4.0];
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
    const v6 = typeof v1 != "undefined";
FuzzerInjectionPoint(7);
    const v7 = v2 < f3;
FuzzerInjectionPoint(8);
    [f3,v6];
FuzzerInjectionPoint(9);
    const v9 = %WasmStruct();
FuzzerInjectionPoint(10);
    return v7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);