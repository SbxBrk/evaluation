
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = undefined;
FuzzerInjectionPoint(3);
    let v5 = [-865879.4747004735];
FuzzerInjectionPoint(4);
    function f6() {
FuzzerInjectionPoint(5);
        v4--;
FuzzerInjectionPoint(6);
        return { ...v5 };
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    v5--;
FuzzerInjectionPoint(9);
    return v4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = f0(f0, f0, f0(f0, f0, f0));
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(f0, v11, f0);
FuzzerInjectionPoint(14);