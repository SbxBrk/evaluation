
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        const v4 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(4);
        let v5;
FuzzerInjectionPoint(5);
        try { v5 = v4.reduceRight(a3, v4); } catch (e) {}
FuzzerInjectionPoint(6);
        v5 - v5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f2(f2);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0(f0());
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);