
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        return f4;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v5 = [f4];
FuzzerInjectionPoint(6);
    class C7 extends Set {

        constructor(a9, a10, a11, a12) {
FuzzerInjectionPoint(8);
            super(v5);
FuzzerInjectionPoint(9);
        }

    }
FuzzerInjectionPoint(11);
    const v13 = new C7(a3, v5, a2, a1);
FuzzerInjectionPoint(12);
    return v13;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();