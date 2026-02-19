
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Math.acosh();
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(4);
        const v9 = (a6 | v7) | a6;
FuzzerInjectionPoint(5);
        let v10;
FuzzerInjectionPoint(6);
        try { v10 = ("55855").repeat(v1); } catch (e) {}
FuzzerInjectionPoint(7);
        v10.slice(v10);
FuzzerInjectionPoint(8);
        v7 <<= v9;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a4;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
const v13 = f3();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(15);
f3(f3, v13, f3);
FuzzerInjectionPoint(16);