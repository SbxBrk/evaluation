
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v9 = Math.sign(887817.6743419173 ^ Int32Array);
FuzzerInjectionPoint(3);
    const v10 = v9 - v9;
FuzzerInjectionPoint(4);
    const v11 = v10 % v10;
FuzzerInjectionPoint(5);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(6);
        const v17 = new SharedArrayBuffer();
FuzzerInjectionPoint(7);
        return v17;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f12(Map, v11);
FuzzerInjectionPoint(10);
    for (let v19 = 0; v19 < 5; v19++) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return v11;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2(Int32Array, Int32Array, Map);
FuzzerInjectionPoint(18);