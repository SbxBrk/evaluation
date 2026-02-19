
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(3);
        let v6 = -v5;
FuzzerInjectionPoint(4);
        v6++;
FuzzerInjectionPoint(5);
        const v8 = ("55855").repeat(a3);
FuzzerInjectionPoint(6);
        try { v8.reduce(v6); } catch (e) {}
FuzzerInjectionPoint(7);
        v8.slice(v8);
FuzzerInjectionPoint(8);
        function f11() {
FuzzerInjectionPoint(9);
            return v5;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return a2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v12 = f1();
FuzzerInjectionPoint(15);
const v13 = f1("55855", "55855", f1);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1(v13, "55855", v12);
FuzzerInjectionPoint(18);