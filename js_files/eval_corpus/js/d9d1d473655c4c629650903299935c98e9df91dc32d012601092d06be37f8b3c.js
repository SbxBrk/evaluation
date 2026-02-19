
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
        return f8;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f8(f1, v5);
FuzzerInjectionPoint(8);
    return Math;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f13(a14, a15, a16) {
FuzzerInjectionPoint(11);
    const v17 = [431.89184619108573,-25113.59668363619,0.7827985194666109,1e-15,2.0,0.25523381659504374,-409.3545299534196,-8.97301829287872e+307,-210826.8687293682];
FuzzerInjectionPoint(12);
    v17.reduceRight(f1);
FuzzerInjectionPoint(13);
    return v17;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f13();
FuzzerInjectionPoint(16);
f13();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(18);
f13();
FuzzerInjectionPoint(19);