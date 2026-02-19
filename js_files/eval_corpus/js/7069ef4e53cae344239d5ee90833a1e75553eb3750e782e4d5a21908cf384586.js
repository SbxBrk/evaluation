
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        a3.toString = f0;
FuzzerInjectionPoint(4);
        a3 !== a3;
FuzzerInjectionPoint(5);
        return a3 ^ a3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f2.valueOf = f2;
FuzzerInjectionPoint(8);
    try { f2(f2); } catch (e) {}
FuzzerInjectionPoint(9);
    f2(-4294967295);
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);