
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Math.acosh();
FuzzerInjectionPoint(2);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(4);
        const v9 = v8 % v8;
FuzzerInjectionPoint(5);
        let v10;
FuzzerInjectionPoint(6);
        try { v10 = ("55855").repeat(v1); } catch (e) {}
FuzzerInjectionPoint(7);
        const v11 = v10.slice(v10);
FuzzerInjectionPoint(8);
        try { v11(v9); } catch (e) {}
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a6;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const t11 = f4(4, f4);
FuzzerInjectionPoint(13);
const v14 = t11(Math);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(15);
f4(v1, "55855", v14);
FuzzerInjectionPoint(16);