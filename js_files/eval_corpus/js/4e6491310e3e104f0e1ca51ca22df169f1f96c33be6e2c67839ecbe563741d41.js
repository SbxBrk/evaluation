
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
        a4++;
FuzzerInjectionPoint(4);
        try { a5(a4); } catch (e) {}
FuzzerInjectionPoint(5);
        return f3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f3(0.6605149937330983, Array);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);