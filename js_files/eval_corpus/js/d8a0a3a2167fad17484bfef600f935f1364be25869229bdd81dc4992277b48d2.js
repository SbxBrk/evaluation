
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(5);
    const v6 = Array(a4);
FuzzerInjectionPoint(6);
    let v7;
FuzzerInjectionPoint(7);
    try { v7 = v6.findIndex(); } catch (e) {}
FuzzerInjectionPoint(8);
    function f8(a9, a10) {
FuzzerInjectionPoint(9);
        return { h: v7 };
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f0.apply(v7);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v13 = f1();
FuzzerInjectionPoint(14);
f1(v13, f0, f1);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
f1(v13, f0, f1);
FuzzerInjectionPoint(17);