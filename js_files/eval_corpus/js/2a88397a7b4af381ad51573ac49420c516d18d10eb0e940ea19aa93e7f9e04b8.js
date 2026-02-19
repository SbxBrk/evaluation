
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        const v6 = {};
FuzzerInjectionPoint(4);
        v6.includes = a3;
FuzzerInjectionPoint(5);
        let v7;
FuzzerInjectionPoint(6);
        try { v7 = v6.includes(f0, f0); } catch (e) {}
FuzzerInjectionPoint(7);
        return v7;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f2(BigInt64Array);
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);