
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C5 extends Set {

    }
FuzzerInjectionPoint(4);
    for (let v6 = 0; v6 < 50; v6++) {
FuzzerInjectionPoint(5);
        new C5();
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    new C5();
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();