
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v7 = new Float32Array(129);
FuzzerInjectionPoint(3);
    const v8 = v7[58];
FuzzerInjectionPoint(4);
    const v9 = v8 >= v8;
FuzzerInjectionPoint(5);
    function f10() {
FuzzerInjectionPoint(6);
        return a3;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f11() {
FuzzerInjectionPoint(9);
        return f1;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f10[Symbol] = f11;
FuzzerInjectionPoint(12);
    new Uint16Array(v9);
FuzzerInjectionPoint(13);
    return 129;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v14 = f1();
FuzzerInjectionPoint(16);
f1(v14, v14, Uint16Array);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(18);
f1(v14, v14, Uint16Array);
FuzzerInjectionPoint(19);