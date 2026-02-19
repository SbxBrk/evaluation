
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    class C3 {

    }
FuzzerInjectionPoint(4);
    const v6 = eval();
FuzzerInjectionPoint(5);
    const v8 = new Int8Array("", v6, v6);
FuzzerInjectionPoint(6);
    v8 == eval;
FuzzerInjectionPoint(7);
    const v10 = {};
FuzzerInjectionPoint(8);
    return a1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = f0(f0, f0);
FuzzerInjectionPoint(11);
f0(v11, v11);
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(f0, f0);