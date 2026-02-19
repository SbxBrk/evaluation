
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let {...v5} = a4 = Uint8ClampedArray;
FuzzerInjectionPoint(3);
    return v5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = f1(f1, Uint8ClampedArray, Uint8ClampedArray);
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1(v6, Uint8ClampedArray, v6);
FuzzerInjectionPoint(9);