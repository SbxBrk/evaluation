
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        class C7 extends Date {

        }
FuzzerInjectionPoint(5);
        const v8 = new C7();
FuzzerInjectionPoint(6);
        v8.getTime();
FuzzerInjectionPoint(7);
        return a4;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f2(f0, f0, f2(a1, f0, f2));
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
    return f2(f0, f2, f0);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0(f0(f0));