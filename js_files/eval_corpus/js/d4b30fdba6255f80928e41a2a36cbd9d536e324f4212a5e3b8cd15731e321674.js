
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f3(a4, a5) {
FuzzerInjectionPoint(3);
        const v7 = Math.constructor;
FuzzerInjectionPoint(4);
        const v8 = v7.is(a5);
FuzzerInjectionPoint(5);
        const v9 = v7.entries(Int16Array);
FuzzerInjectionPoint(6);
        v9.toSpliced(v8);
FuzzerInjectionPoint(7);
        return v9;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v11 = f3(a1, a1);
FuzzerInjectionPoint(10);
    try { v11.reduce(f3); } catch (e) {}
FuzzerInjectionPoint(11);
    return Int16Array;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);