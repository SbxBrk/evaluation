
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C6 {

        static {
FuzzerInjectionPoint(4);
            const v8 = Number();
FuzzerInjectionPoint(5);
            C6[2629654371] = false;
FuzzerInjectionPoint(6);
            for (const v9 in this) {
FuzzerInjectionPoint(7);
                const v10 = v9.constructor;
FuzzerInjectionPoint(8);
                try { v10.apply(this, v8); } catch (e) {}
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
        }

    }
FuzzerInjectionPoint(12);
    return a2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v12 = f0(f0, f0, f0);
FuzzerInjectionPoint(15);
const v13 = f0();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0(f0, v12, v13);