
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [35708,63521];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    class C5 {

    }
FuzzerInjectionPoint(5);
    const v7 = Math.log10(Math);
FuzzerInjectionPoint(6);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(7);
        a11++;
FuzzerInjectionPoint(8);
        return a9;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const t9 = f8(f8, C5, v7);
FuzzerInjectionPoint(11);
    t9(a3, v0, v0);
FuzzerInjectionPoint(12);
    return a2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v15 = f1(v0, f1, f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1(v15, f1, v15);