
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [[false,false,false,false,false]];
FuzzerInjectionPoint(2);
let v4 = [-2.0];
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    v4[2544] = false;
FuzzerInjectionPoint(5);
    v4 = v3;
FuzzerInjectionPoint(6);
    return false;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f5();
FuzzerInjectionPoint(9);
f5();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(11);
f5();
FuzzerInjectionPoint(12);