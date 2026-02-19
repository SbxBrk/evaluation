
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2147483648;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v5 = {};
FuzzerInjectionPoint(4);
    Math.tanh(a4);
FuzzerInjectionPoint(5);
    --v0 << v0;
FuzzerInjectionPoint(6);
    let v10 = -2.2250738585072014e-308;
FuzzerInjectionPoint(7);
    v10--;
FuzzerInjectionPoint(8);
    function f12(a13, a14) {
FuzzerInjectionPoint(9);
        return { d: v10 };
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f12();
FuzzerInjectionPoint(12);
    v5[4];
FuzzerInjectionPoint(13);
    return f1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v18 = f1(f1, f1, v0);
FuzzerInjectionPoint(16);
const v19 = f1();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(18);
f1(v19, v19, v18);
FuzzerInjectionPoint(19);