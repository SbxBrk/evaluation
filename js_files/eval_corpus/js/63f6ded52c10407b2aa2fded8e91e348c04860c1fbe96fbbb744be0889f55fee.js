
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 6;
FuzzerInjectionPoint(2);
const v2 = v1--;
FuzzerInjectionPoint(3);
const v3 = new Uint16Array(v2, v2, v2);
FuzzerInjectionPoint(4);
function f5(a6) {
FuzzerInjectionPoint(5);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    v3[64] %= v1;
FuzzerInjectionPoint(8);
    return v2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f5(v1);
FuzzerInjectionPoint(11);
f5();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(13);
f5();
FuzzerInjectionPoint(14);