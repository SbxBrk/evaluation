
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(3);
        const v6 = v5++;
FuzzerInjectionPoint(4);
        const v7 = ("55855").repeat(a2);
FuzzerInjectionPoint(5);
        v7[v6] /= v5;
FuzzerInjectionPoint(6);
        v7.slice(v7);
FuzzerInjectionPoint(7);
        function f9() {
FuzzerInjectionPoint(8);
            return f9;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return "55855";
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);