
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = { a: -4294967295, a: -163530867 };
FuzzerInjectionPoint(3);
    v3.a;
FuzzerInjectionPoint(4);
    const v5 = [536870912,4];
FuzzerInjectionPoint(5);
    function f6(a7, a8) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    v5.toString = f6;
FuzzerInjectionPoint(8);
    v3.a;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);