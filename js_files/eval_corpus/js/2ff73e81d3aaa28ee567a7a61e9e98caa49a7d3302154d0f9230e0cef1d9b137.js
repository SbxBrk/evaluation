
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = "-767161113" >> "-767161113";
FuzzerInjectionPoint(3);
    const v7 = 128 ** v6;
FuzzerInjectionPoint(4);
    class C8 {

    }
FuzzerInjectionPoint(6);
    function f9() {
FuzzerInjectionPoint(7);
        return v6;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v10 = { __proto__: C8, c: f9, d: v7 };
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0(f0, f0, f0);
FuzzerInjectionPoint(13);
const v12 = f0();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
const v14 = v12();
FuzzerInjectionPoint(17);
const v15 = v12();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(v12);
FuzzerInjectionPoint(19);
v12(v14, f0, v15);