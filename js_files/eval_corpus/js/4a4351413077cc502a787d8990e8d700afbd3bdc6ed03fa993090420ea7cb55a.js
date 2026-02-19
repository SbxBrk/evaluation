
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v5 = 16;
FuzzerInjectionPoint(3);
    v5--;
FuzzerInjectionPoint(4);
    class C7 {

        static [512] = v5;

    }
FuzzerInjectionPoint(7);
    try { C7(); } catch (e) {}
FuzzerInjectionPoint(8);
    return v5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = f1(512, f1, 512);
FuzzerInjectionPoint(11);
f1(512, f1, 512);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1(f1, v9, 512);