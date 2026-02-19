
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
        try { new a5(0.6605149937330983); } catch (e) {}
FuzzerInjectionPoint(4);
        return a6;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f3(0.6605149937330983, Array);
FuzzerInjectionPoint(7);
    return f3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const t8 = f2();
FuzzerInjectionPoint(10);
t8();
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);