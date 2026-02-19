
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Math.acosh();
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(4);
        v7 * v7;
FuzzerInjectionPoint(5);
        try { ("55855").repeat(v1); } catch (e) {}
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return Math;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v10 = f3(v1, Math, Math);
FuzzerInjectionPoint(10);
f3(Math, v10, v10);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(12);
f3(f3, v1, v1);
FuzzerInjectionPoint(13);