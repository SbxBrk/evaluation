
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
        const v7 = { 68: a5 };
FuzzerInjectionPoint(4);
        const v10 = [{ 1073741825: -1.6992212676582271e+308 }];
FuzzerInjectionPoint(5);
        const v11 = { arguments: v10 };
FuzzerInjectionPoint(6);
        return a6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f3(a2, a1, a1);
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v14 = f0(f0, f0(f0, f0));
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(f0, v14);
FuzzerInjectionPoint(14);