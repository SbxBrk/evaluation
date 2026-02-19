
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v8 = Math.sign(887817.6743419173 ^ Int32Array);
FuzzerInjectionPoint(3);
    const v10 = -(v8 - v8);
FuzzerInjectionPoint(4);
    function f11() {
FuzzerInjectionPoint(5);
        for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return { b: v10 };
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f11();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v16 = f1(f1, f1(), f1);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1(Int32Array, v16, v16);
FuzzerInjectionPoint(14);