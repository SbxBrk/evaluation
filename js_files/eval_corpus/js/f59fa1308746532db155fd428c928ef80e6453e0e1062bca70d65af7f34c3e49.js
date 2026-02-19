
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    a2 ?? a2;
FuzzerInjectionPoint(3);
    a4 ?? a4;
FuzzerInjectionPoint(4);
    a2 ?? a2;
FuzzerInjectionPoint(5);
    const v8 = a3 ?? a3;
FuzzerInjectionPoint(6);
    v8 ?? v8;
FuzzerInjectionPoint(7);
    a4 ?? a4;
FuzzerInjectionPoint(8);
    const v14 = {

        [a2](a12, a13) {
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    const v15 = v14.constructor;
FuzzerInjectionPoint(13);
    v15.hasOwn(3, f1);
FuzzerInjectionPoint(14);
    let v17;
FuzzerInjectionPoint(15);
    try { v17 = new v15(a4); } catch (e) {}
FuzzerInjectionPoint(16);
    v17.h = v17;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v18 = f1();
FuzzerInjectionPoint(19);
f1(3, v18, f1);
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(21);
f1(v18, f1, f1);