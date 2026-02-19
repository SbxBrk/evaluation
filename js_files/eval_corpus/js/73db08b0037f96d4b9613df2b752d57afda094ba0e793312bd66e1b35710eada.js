
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v8 = Math.sign(887817.6743419173 ^ Int32Array);
FuzzerInjectionPoint(3);
    const v9 = v8 - v8;
FuzzerInjectionPoint(4);
    function f10(a11) {
FuzzerInjectionPoint(5);
        for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f10(v9);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);