
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [0,-9007199254740992,1030904521,15,-1541826893,-267022678,-9223372036854775807];
FuzzerInjectionPoint(2);
const v5 = ([4,-256,268435456,4096]).toSpliced(Int32Array, 1)[2];
FuzzerInjectionPoint(3);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(4);
    Array(a9).pop();
FuzzerInjectionPoint(5);
    return a8;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f6(v2, v2, v5);
FuzzerInjectionPoint(8);
f6();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(10);
f6();
FuzzerInjectionPoint(11);