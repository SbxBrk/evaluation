
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5(a6) {
FuzzerInjectionPoint(3);
        const v7 = a6 / a6;
FuzzerInjectionPoint(4);
        v7 % v7;
FuzzerInjectionPoint(5);
        return 255;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f5(255);
FuzzerInjectionPoint(8);
    ArrayBuffer.isView(f5);
FuzzerInjectionPoint(9);
    return f1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v12 = f1(255, 255, 255);
FuzzerInjectionPoint(12);
v12();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1(v12, v12, v12);
FuzzerInjectionPoint(15);