
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v8 = Math.sign(887817.6743419173 ^ Int32Array);
FuzzerInjectionPoint(3);
    class C9 {

    }
FuzzerInjectionPoint(5);
    class C10 extends C9 {

    }
FuzzerInjectionPoint(7);
    new C10();
FuzzerInjectionPoint(8);
    new C10();
FuzzerInjectionPoint(9);
    const v16 = {

        [a2](a14, a15) {
FuzzerInjectionPoint(11);
        },

        e: v8,

    };
FuzzerInjectionPoint(14);
    return v16;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1(Int32Array, f1, Int32Array);
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(19);
f1();