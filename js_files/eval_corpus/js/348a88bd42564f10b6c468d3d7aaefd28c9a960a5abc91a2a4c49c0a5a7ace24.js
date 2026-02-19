
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    class C2 {

    }
FuzzerInjectionPoint(4);
    function f3() {
FuzzerInjectionPoint(5);
        const v5 = new Uint8ClampedArray();
FuzzerInjectionPoint(6);
        v5[0] = C2;
FuzzerInjectionPoint(7);
        return v5;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f3();
FuzzerInjectionPoint(10);
    return a1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v7 = f0(f0);
FuzzerInjectionPoint(13);
f0(f0);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(v7);