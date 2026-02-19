
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        const v3 = Int8Array[3];
FuzzerInjectionPoint(4);
        ("minor").codePointAt();
FuzzerInjectionPoint(5);
        return v3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f1();
FuzzerInjectionPoint(8);
    f1();
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);