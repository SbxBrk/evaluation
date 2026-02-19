
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

        static set name(a6) {
FuzzerInjectionPoint(4);
        }

    }
FuzzerInjectionPoint(6);
    const v7 = new C4();
FuzzerInjectionPoint(7);
    const v8 = v7.constructor;
FuzzerInjectionPoint(8);
    const v9 = new v8(v8, a1, f0);
FuzzerInjectionPoint(9);
    const v10 = v9.constructor;
FuzzerInjectionPoint(10);
    v10.bind(a2, a1, f0, v10);
FuzzerInjectionPoint(11);
    return v9;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v12 = f0();
FuzzerInjectionPoint(14);
const v13 = f0(v12, v12, v12);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0(v13, v12, f0);