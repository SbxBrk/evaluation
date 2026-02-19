
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(3);
        v5 = a3;
FuzzerInjectionPoint(4);
        const v6 = ("55855").repeat(a3);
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
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v9 = f0(f0, f0, f0);
FuzzerInjectionPoint(13);
f0(f0, v9, f0);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
v9();
FuzzerInjectionPoint(16);