
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        let v7 = Math.round(a5);
FuzzerInjectionPoint(4);
        v7--;
FuzzerInjectionPoint(5);
        const v11 = [];
FuzzerInjectionPoint(6);
        return Reflect.apply(Math.round, "o", v11);
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v14 = f2();
FuzzerInjectionPoint(9);
    f2(f0, v14, v14);
FuzzerInjectionPoint(10);
    return v14;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0(f0);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(f0);
FuzzerInjectionPoint(16);