
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v8 = Math.sign(887817.6743419173 ^ Int32Array);
FuzzerInjectionPoint(3);
    const v10 = -(v8 - v8);
FuzzerInjectionPoint(4);
    const v11 = v10 >> v10;
FuzzerInjectionPoint(5);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(6);
        v11 ?? a13;
FuzzerInjectionPoint(7);
        return a13;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    for (let v17 = 0; v17 < 5; v17++) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v18 = f1();
FuzzerInjectionPoint(14);
f1(v18, v18, v18);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
f1(Int32Array, Int32Array, Int32Array);
FuzzerInjectionPoint(17);