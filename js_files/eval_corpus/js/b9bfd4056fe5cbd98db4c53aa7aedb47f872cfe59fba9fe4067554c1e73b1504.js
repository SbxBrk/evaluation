
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 9007199254740992n * 9007199254740992n;
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    const v4 = { __proto__: v1 };
FuzzerInjectionPoint(4);
    class C7 {

        [135.54224513105692] = -2147483647;

    }
FuzzerInjectionPoint(7);
    const v8 = new C7();
FuzzerInjectionPoint(8);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(9);
        return { ...v8 };
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f9();
FuzzerInjectionPoint(12);
    v4.f = v4;
FuzzerInjectionPoint(13);
    const v15 = [2,5,-13,1,13,-4294967295,268435440,4294967297];
FuzzerInjectionPoint(14);
    const v17 = new Uint32Array();
FuzzerInjectionPoint(15);
    v15.__proto__ = v17;
FuzzerInjectionPoint(16);
    return v8;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
const v19 = f2();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(21);
f2(v19);