
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 6;
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
const v3 = new Uint16Array();
FuzzerInjectionPoint(4);
function f5(a6) {
FuzzerInjectionPoint(5);
    v3[64] %= v1;
FuzzerInjectionPoint(6);
    return Uint16Array;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f5();
FuzzerInjectionPoint(9);
f5();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(11);
f5();
FuzzerInjectionPoint(12);