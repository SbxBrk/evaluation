
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v7 = (a4 ?? f2).prototype;
FuzzerInjectionPoint(3);
    try { v7.constructor("-44590", v7); } catch (e) {}
FuzzerInjectionPoint(4);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(7);
        const v17 = {

            toString(a13, a14, a15, a16) {
FuzzerInjectionPoint(9);
                return a15;
FuzzerInjectionPoint(10);
            },

        };
FuzzerInjectionPoint(12);
        Math[-1199707794 + v11] = v11;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    class C20 {

        static [512] = 16;

    }
FuzzerInjectionPoint(17);
    return a3;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v21 = f2();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(21);
f2(v21, f2, "-44590");