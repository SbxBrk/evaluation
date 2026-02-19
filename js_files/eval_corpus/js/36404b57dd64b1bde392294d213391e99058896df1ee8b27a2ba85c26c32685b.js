
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v8 = Math.sign(887817.6743419173 ^ Int32Array);
FuzzerInjectionPoint(3);
    let v10 = -(v8 - v8);
FuzzerInjectionPoint(4);
    v10--;
FuzzerInjectionPoint(5);
    v10--;
FuzzerInjectionPoint(6);
    function f13(a14) {
FuzzerInjectionPoint(7);
        for (let v15 = 0; v15 < 5; v15++) {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return f1;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f13(v10);
FuzzerInjectionPoint(12);
    return a4;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v17 = f1();
FuzzerInjectionPoint(15);
f1(Int32Array, v17, v17);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1(v17, f1, f1);
FuzzerInjectionPoint(18);