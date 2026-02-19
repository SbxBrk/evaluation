
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
    const t0 = "l9id";
FuzzerInjectionPoint(4);
    t0();
FuzzerInjectionPoint(5);
    } catch (e) {}
FuzzerInjectionPoint(6);
    class C7 {

        static ["l9id"];

        static [WeakMap] = a1;

    }
FuzzerInjectionPoint(10);
    return a1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v8 = f0(f0);
FuzzerInjectionPoint(13);
const v9 = f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
v8(v9, v8, v9);