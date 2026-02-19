
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = undefined;
FuzzerInjectionPoint(3);
    const v5 = [-865879.4747004735];
FuzzerInjectionPoint(4);
    function f6() {
FuzzerInjectionPoint(5);
        v4--;
FuzzerInjectionPoint(6);
        const v8 = { ...v5 };
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    let v9 = a3--;
FuzzerInjectionPoint(9);
    v9--;
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v11 = f0();
FuzzerInjectionPoint(13);
f0(v11, v11, v11);
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);