
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
        let v7;
FuzzerInjectionPoint(4);
        try { v7 = new a5(); } catch (e) {}
FuzzerInjectionPoint(5);
        return v7;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f3(f3, f3, f3);
FuzzerInjectionPoint(8);
    f3(0.6605149937330983, Array);
FuzzerInjectionPoint(9);
    return f2;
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