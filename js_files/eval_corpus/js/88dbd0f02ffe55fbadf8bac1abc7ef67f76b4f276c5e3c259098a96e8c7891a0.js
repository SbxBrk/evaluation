
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = { a: -4294967295 };
FuzzerInjectionPoint(3);
    const v3 = [536870912,4];
FuzzerInjectionPoint(4);
    function f4() {
FuzzerInjectionPoint(5);
        return v3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    v3.valueOf = f4;
FuzzerInjectionPoint(8);
    v2.a;
FuzzerInjectionPoint(9);
    return f4;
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