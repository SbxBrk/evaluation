
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
        let v5;
FuzzerInjectionPoint(4);
        try { v5 = new a2(); } catch (e) {}
FuzzerInjectionPoint(5);
        Math.log1p(v5);
FuzzerInjectionPoint(6);
        return a2;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v8 = f1(f1);
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
    f1();
FuzzerInjectionPoint(11);
    return v8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);