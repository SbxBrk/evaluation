
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

    }
FuzzerInjectionPoint(4);
    const v6 = Math.max(a2, a2);
FuzzerInjectionPoint(5);
    v6 % v6;
FuzzerInjectionPoint(6);
    const v8 = Math.log10(Math);
FuzzerInjectionPoint(7);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(8);
        a12 << a12;
FuzzerInjectionPoint(9);
        return a11;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f9(f9, C4, v8);
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v15 = f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0(v15, v15, v15);