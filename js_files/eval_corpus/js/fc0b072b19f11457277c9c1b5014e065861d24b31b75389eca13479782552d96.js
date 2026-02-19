
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Math.acosh(Math);
FuzzerInjectionPoint(2);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(4);
        v8++;
FuzzerInjectionPoint(5);
        let v10;
FuzzerInjectionPoint(6);
        try { v10 = ("55855").repeat(v1); } catch (e) {}
FuzzerInjectionPoint(7);
        v10.slice(v10).at;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return a6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v13 = f4(4, f4);
FuzzerInjectionPoint(12);
v13(v13, "55855");
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);