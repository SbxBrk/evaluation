
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v7 = Math.sin(-1024);
FuzzerInjectionPoint(3);
    new Uint8ClampedArray();
FuzzerInjectionPoint(4);
    v7 ^ v7;
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(f1, Uint8ClampedArray, Uint8ClampedArray);
FuzzerInjectionPoint(8);
const v11 = f1();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(10);
f1(v11, f1, f1);
FuzzerInjectionPoint(11);