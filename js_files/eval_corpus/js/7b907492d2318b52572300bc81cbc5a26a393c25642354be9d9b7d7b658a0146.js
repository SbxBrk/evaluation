
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v8 = {

        set a(a5) {
FuzzerInjectionPoint(4);
            eval(a3);
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    const v11 = new Int8Array(255);
FuzzerInjectionPoint(8);
    const v12 = v11[32];
FuzzerInjectionPoint(9);
    const t8 = constructor(constructor, constructor, f0, f0, constructor);
FuzzerInjectionPoint(10);
    t8[Symbol.dispose] = v12;
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v17 = f0();
FuzzerInjectionPoint(14);
f0(v17, v17, f0);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();