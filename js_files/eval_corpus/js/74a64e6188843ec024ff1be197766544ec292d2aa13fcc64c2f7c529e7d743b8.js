
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    let v2 = -0.0;
FuzzerInjectionPoint(3);
    function f4(a5, a6) {
FuzzerInjectionPoint(4);
        const v8 = Math.constructor;
FuzzerInjectionPoint(5);
        const v9 = v8.is(a6, v2);
FuzzerInjectionPoint(6);
        const v10 = v8.entries(Int16Array);
FuzzerInjectionPoint(7);
        const v11 = --v2;
FuzzerInjectionPoint(8);
        v10.toSpliced(v9);
FuzzerInjectionPoint(9);
        eval(v11);
FuzzerInjectionPoint(10);
        return eval;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f4(f4, v2);
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v16 = f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0(v16);
FuzzerInjectionPoint(19);