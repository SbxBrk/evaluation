
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C5 extends Date {

    }
FuzzerInjectionPoint(4);
    const v6 = new C5();
FuzzerInjectionPoint(5);
    v6.getTime();
FuzzerInjectionPoint(6);
    return v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v8 = f0();
FuzzerInjectionPoint(9);
const v9 = f0(v8, f0, v8);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(v8, v9, f0);