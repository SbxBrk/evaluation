
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(2);
    function f9() {
FuzzerInjectionPoint(3);
        const v11 = [];
FuzzerInjectionPoint(4);
        Reflect.apply(("object").concat, a8, v11);
FuzzerInjectionPoint(5);
        return f9;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f9();
FuzzerInjectionPoint(8);
    const v15 = f9();
FuzzerInjectionPoint(9);
    f9();
FuzzerInjectionPoint(10);
    return v15;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v17 = f5(3916, 512, BigUint64Array);
FuzzerInjectionPoint(13);
f5(v17, v17, Int8Array);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(15);
f5(v17, 512, 3916);
FuzzerInjectionPoint(16);