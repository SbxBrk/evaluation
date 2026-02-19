
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    ~a2;
FuzzerInjectionPoint(3);
    return { 756: Int32Array };
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f6(a7) {
FuzzerInjectionPoint(6);
    function f8() {
FuzzerInjectionPoint(7);
        ([536870912,4]).reduceRight(f1);
FuzzerInjectionPoint(8);
        return a7;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    try { f8(); } catch (e) {}
FuzzerInjectionPoint(11);
    return f8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f6(f6);
FuzzerInjectionPoint(14);
f6(f6);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(16);
f6();
FuzzerInjectionPoint(17);