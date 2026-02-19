
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = {};
FuzzerInjectionPoint(3);
    class C5 {

        m(a7, a8, a9, a10) {
FuzzerInjectionPoint(5);
        }

        [135.54224513105692] = -2147483647;

    }
FuzzerInjectionPoint(8);
    const v11 = new C5();
FuzzerInjectionPoint(9);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(10);
        return { ...v11 };
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f12();
FuzzerInjectionPoint(13);
    const v18 = [2,5,-13,1,13,-4294967295,268435440,4294967297];
FuzzerInjectionPoint(14);
    const v20 = new Uint32Array();
FuzzerInjectionPoint(15);
    v18.__proto__ = v20;
FuzzerInjectionPoint(16);
    return Uint32Array;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
f0(f0);
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(21);
f0();