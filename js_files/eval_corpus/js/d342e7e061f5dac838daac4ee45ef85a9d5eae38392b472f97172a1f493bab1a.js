
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v5 = 640;
FuzzerInjectionPoint(3);
    v5--;
FuzzerInjectionPoint(4);
    const v7 = [-1000000.0];
FuzzerInjectionPoint(5);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(6);
        const v12 = { h: v7, 2: a11, e: v5 };
FuzzerInjectionPoint(7);
        class C14 {

            static #c = 14;

        }
FuzzerInjectionPoint(10);
        v12[2];
FuzzerInjectionPoint(11);
        return f0;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v16 = f8(v7, f0, f0);
FuzzerInjectionPoint(14);
    f8(v16, f8(v16, v16, f8), v16);
FuzzerInjectionPoint(15);
    let v19;
FuzzerInjectionPoint(16);
    try { v19 = ("string").raw(); } catch (e) {}
FuzzerInjectionPoint(17);
    return v19;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
const v21 = f0();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(22);
f0(v21, f0, f0);