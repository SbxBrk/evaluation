
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
        const v6 = v4 != (v4 ** v4);
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
        const t0 = "5vs9K";
FuzzerInjectionPoint(6);
        t0();
FuzzerInjectionPoint(7);
        } catch (e) {}
FuzzerInjectionPoint(8);
        v6 || v6;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v10 = f0(f0, f0, f0);
FuzzerInjectionPoint(13);
const v11 = f0(f0, v10, v10);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(v10, v11, v10);
FuzzerInjectionPoint(16);