
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(3);
        v5 **= v5;
FuzzerInjectionPoint(4);
        const v6 = ("55855").repeat(v5);
FuzzerInjectionPoint(5);
        v6.slice(v6);
FuzzerInjectionPoint(6);
        function f8() {
FuzzerInjectionPoint(7);
            return f8;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v10 = f1("55855", f1(), f1);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1(v10, "55855", v10);
FuzzerInjectionPoint(15);