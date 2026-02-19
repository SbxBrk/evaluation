
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v7 = Math.sign(a4 ^ Int32Array);
FuzzerInjectionPoint(3);
    const v8 = v7 - v7;
FuzzerInjectionPoint(4);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v10 = Math.acosh(v8);
FuzzerInjectionPoint(7);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(8);
        function f16(a17) {
FuzzerInjectionPoint(9);
            return a4;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        Object.defineProperty(a14, "d", { set: f16 });
FuzzerInjectionPoint(12);
        return a15;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f12(4, f12);
FuzzerInjectionPoint(15);
    v10 - v10;
FuzzerInjectionPoint(16);
    return f1;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v20 = f1();
FuzzerInjectionPoint(19);
const v21 = f1();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(21);
f1(v20, v21, v20);
FuzzerInjectionPoint(22);