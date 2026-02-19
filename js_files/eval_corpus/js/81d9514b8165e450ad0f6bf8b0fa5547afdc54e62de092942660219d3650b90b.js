
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Math.max(a2, -4);
FuzzerInjectionPoint(3);
    Date();
FuzzerInjectionPoint(4);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(5);
        return f1;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f8(f1, v5);
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f13(a14, a15, a16) {
FuzzerInjectionPoint(11);
    return ([748.2515196322668,2.0,0.09242397897926669]).reduceRight(f1);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f13(f1, -4, f1);
FuzzerInjectionPoint(14);
f13(-4, f1, -4);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(16);
f13();
FuzzerInjectionPoint(17);