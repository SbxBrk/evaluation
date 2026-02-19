
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    class C5 extends a4 {

    }
FuzzerInjectionPoint(4);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
        try { a7.caller(f1, a7); } catch (e) {}
FuzzerInjectionPoint(6);
        return a2;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f6(f6);
FuzzerInjectionPoint(9);
    function f12(a13) {
FuzzerInjectionPoint(10);
        return f1;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    new f12(f12);
FuzzerInjectionPoint(13);
    return f6;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v15 = f1(Float32Array, Float32Array, Float32Array);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
gc();
FuzzerInjectionPoint(18);
f1(Float32Array, Float32Array, v15);