
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    for (let i6 = 0;

        (() => {
FuzzerInjectionPoint(6);
            i6++;
FuzzerInjectionPoint(7);
            i6++;
FuzzerInjectionPoint(8);
            const v10 = i6 < 4;
FuzzerInjectionPoint(9);
            C0.isConcatSpreadable *= i6;
FuzzerInjectionPoint(10);
            Math.acosh(Uint8Array);
FuzzerInjectionPoint(11);
            return v10;
FuzzerInjectionPoint(12);
        })();

        i6++) {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f2;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f2(f2, Uint8Array);
FuzzerInjectionPoint(18);
const v17 = f2();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(20);
v17(Uint8Array, f2);