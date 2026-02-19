
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        return f4;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f5(a6) {
FuzzerInjectionPoint(6);
        a6 & a6;
FuzzerInjectionPoint(7);
        return a6;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return ([-4.0,f4]).some(f5, 77);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2(77);
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2(f2);
FuzzerInjectionPoint(15);