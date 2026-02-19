
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array();
FuzzerInjectionPoint(2);
let v3 = 64;
FuzzerInjectionPoint(3);
v3--;
FuzzerInjectionPoint(4);
function f5(a6) {
FuzzerInjectionPoint(5);
    v2[v3] %= 6;
FuzzerInjectionPoint(6);
    return a6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f5(v2);
FuzzerInjectionPoint(9);
f5(v2);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(11);
f5();
FuzzerInjectionPoint(12);