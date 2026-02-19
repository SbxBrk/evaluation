
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function* f6(a7, a8) {
FuzzerInjectionPoint(2);
    for (let v9 = 0; v9 < 32; v9++) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    return "c";
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v10 = f6();
FuzzerInjectionPoint(7);
function f12(a13, a14, a15) {
FuzzerInjectionPoint(8);
    return { 1897: v10 };
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f12();
FuzzerInjectionPoint(11);
f12(4, "c", f6);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(13);
f12();
FuzzerInjectionPoint(14);