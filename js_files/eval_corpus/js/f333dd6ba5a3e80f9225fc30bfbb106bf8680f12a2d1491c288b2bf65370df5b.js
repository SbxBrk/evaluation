
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Math.acosh();
FuzzerInjectionPoint(2);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(4);
        let v9;
FuzzerInjectionPoint(5);
        try { v9 = ("55855").repeat(v1); } catch (e) {}
FuzzerInjectionPoint(6);
        const v10 = v9.codePointAt(v8);
FuzzerInjectionPoint(7);
        const v11 = v9.slice(v9);
FuzzerInjectionPoint(8);
        try { v11(v8, v9, v11, v10); } catch (e) {}
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a6;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v13 = f4(4, f4);
FuzzerInjectionPoint(13);
v13(v13, v13, v1, Math);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(15);
f4(v13, Math, 4);
FuzzerInjectionPoint(16);