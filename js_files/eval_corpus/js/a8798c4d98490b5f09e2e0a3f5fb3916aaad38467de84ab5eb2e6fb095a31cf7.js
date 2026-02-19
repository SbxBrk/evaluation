
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = 10;
FuzzerInjectionPoint(3);
    for (; v4--;) {
FuzzerInjectionPoint(4);
        const v7 = Int8Array >> 9902;
FuzzerInjectionPoint(5);
        v7 & v7;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    class C10 extends Set {

        constructor(a12, a13, a14, a15) {
FuzzerInjectionPoint(9);
            const t8 = "n";
FuzzerInjectionPoint(10);
            t8.length ??= v4;
FuzzerInjectionPoint(11);
        }

    }
FuzzerInjectionPoint(13);
    return C10;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v17 = f1(f1, f1);
FuzzerInjectionPoint(16);
f1(v17, f1);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(18);
f1(f1, v17);