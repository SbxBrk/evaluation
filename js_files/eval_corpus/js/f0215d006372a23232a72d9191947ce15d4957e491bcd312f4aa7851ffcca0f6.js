
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v3 = `toString${[f0,f0,f0,f0]}string`;
FuzzerInjectionPoint(3);
    const v4 = [60722,903,64];
FuzzerInjectionPoint(4);
    v4.b = v3;
FuzzerInjectionPoint(5);
    function f5(a6, a7) {
FuzzerInjectionPoint(6);
        return a7;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    class C8 {

        e = f5;

    }
FuzzerInjectionPoint(11);
    function f9(a10) {
FuzzerInjectionPoint(12);
        return f5;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    try { a1.reduce(f9, v4); } catch (e) {}
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0(f0());
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0(f0);