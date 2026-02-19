
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const t1 = "1073741823";
FuzzerInjectionPoint(3);
    t1[122] <<= -4294967295;
FuzzerInjectionPoint(4);
    function f4() {
FuzzerInjectionPoint(5);
        const v5 = {};
FuzzerInjectionPoint(6);
        v5.p(f4);
FuzzerInjectionPoint(7);
        return v5;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);