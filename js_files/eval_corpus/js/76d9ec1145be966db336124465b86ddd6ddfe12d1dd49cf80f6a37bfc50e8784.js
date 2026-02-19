
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Math.acosh(Math);
FuzzerInjectionPoint(2);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(4);
        let v9 = v8++;
FuzzerInjectionPoint(5);
        v9--;
FuzzerInjectionPoint(6);
        let v11;
FuzzerInjectionPoint(7);
        try { v11 = ("55855").repeat(v1); } catch (e) {}
FuzzerInjectionPoint(8);
        v11.charCodeAt(v9);
FuzzerInjectionPoint(9);
        v11.slice(v11);
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return a6;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const t12 = f4(1, f4);
FuzzerInjectionPoint(14);
t12();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(16);
f4();
FuzzerInjectionPoint(17);