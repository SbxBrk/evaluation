
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    class C3 extends Uint8ClampedArray {

    }
FuzzerInjectionPoint(4);
    const v4 = new C3();
FuzzerInjectionPoint(5);
    async function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
        [...v4];
FuzzerInjectionPoint(7);
        return C3;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f5();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();