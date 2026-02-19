
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    const v9 = 887817.6743419173 ^ Int32Array;
FuzzerInjectionPoint(3);
    const v10 = Math.sign(v9);
FuzzerInjectionPoint(4);
    const v12 = (v10 - v10) % 12;
FuzzerInjectionPoint(5);
    function f13(a14, a15, a16) {
FuzzerInjectionPoint(6);
        const v18 = new SharedArrayBuffer(v9, SharedArrayBuffer);
FuzzerInjectionPoint(7);
        return v18;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f13(Map, v12);
FuzzerInjectionPoint(10);
    for (let v20 = 0; v20 < 5; v20++) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return 887817.6743419173;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v21 = f3(Int32Array, Int32Array, f3);
FuzzerInjectionPoint(15);
f3(Map, f3, v21);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(17);
f3(v21, 12, v21);
FuzzerInjectionPoint(18);