
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-172464.17609313363,4.0,1000000.0,-2.0,402036.1708788681,5.5928622961727104e+306];
FuzzerInjectionPoint(2);
let v1 = [1000000000.0,-7.881063154588077,-0.5319255014065547,-1.0];
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    if (Int8Array[921]) {
FuzzerInjectionPoint(5);
        v1 = v0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return Int8Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);