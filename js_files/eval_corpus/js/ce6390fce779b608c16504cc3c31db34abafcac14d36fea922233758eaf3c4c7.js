
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        let v7 = Math.trunc(a5);
FuzzerInjectionPoint(4);
        v7--;
FuzzerInjectionPoint(5);
        const v11 = [Reflect,Reflect,Reflect,Reflect];
FuzzerInjectionPoint(6);
        const v13 = Reflect.apply(Math.round, "o", v11);
FuzzerInjectionPoint(7);
        eval();
FuzzerInjectionPoint(8);
        return v13;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v16 = f2(f0, a1, a1);
FuzzerInjectionPoint(11);
    f2(f0, v16, v16);
FuzzerInjectionPoint(12);
    return a1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0(f0());
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);