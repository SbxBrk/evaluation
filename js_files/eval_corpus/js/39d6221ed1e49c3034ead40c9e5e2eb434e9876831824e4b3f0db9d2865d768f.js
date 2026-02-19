
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Math.acosh(25176);
FuzzerInjectionPoint(2);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(4);
        const v10 = v9 % 25176;
FuzzerInjectionPoint(5);
        let v11;
FuzzerInjectionPoint(6);
        try { v11 = ("55855").repeat(v2); } catch (e) {}
FuzzerInjectionPoint(7);
        const v12 = v11.slice(v11);
FuzzerInjectionPoint(8);
        try { v12(v10); } catch (e) {}
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const t11 = f5(4, f5);
FuzzerInjectionPoint(13);
const v15 = t11();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(15);
f5("55855", v2, v15);
FuzzerInjectionPoint(16);