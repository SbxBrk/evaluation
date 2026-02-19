
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8ClampedArray();
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    eval(a3);
FuzzerInjectionPoint(6);
    v1[9] = undefined;
FuzzerInjectionPoint(7);
    return a3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v10 = f2(Uint8ClampedArray, v1, v1);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(12);
f2(f2, v10, f2);
FuzzerInjectionPoint(13);