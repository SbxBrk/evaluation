
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(6);
        return { [a5]: f1 };
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f8() {
FuzzerInjectionPoint(11);
    const v10 = f0.call(-4294967295, f8, f0);
FuzzerInjectionPoint(12);
    ({ a: -4294967295 }).a;
FuzzerInjectionPoint(13);
    return v10;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f8();
FuzzerInjectionPoint(16);
f8();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(18);
f8();
FuzzerInjectionPoint(19);