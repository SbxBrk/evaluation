
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(1000);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    for (let v7 = 0; v7 < 500; v7++) {
FuzzerInjectionPoint(4);
        v2[180] -= v7;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);