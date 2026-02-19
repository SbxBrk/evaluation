
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    function f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
        a5.__lookupSetter__;
FuzzerInjectionPoint(4);
        a6--;
FuzzerInjectionPoint(5);
        a5.length = a5;
FuzzerInjectionPoint(6);
        a6 <= a6;
FuzzerInjectionPoint(7);
        return a6;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f3(f3, f3, 16);
FuzzerInjectionPoint(10);
    return f3(15946, 16);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);