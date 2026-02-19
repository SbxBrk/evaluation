
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(3);
        v5++;
FuzzerInjectionPoint(4);
        const v7 = v5++;
FuzzerInjectionPoint(5);
        const v8 = ("55855").repeat();
FuzzerInjectionPoint(6);
        v8[v7] /= v5;
FuzzerInjectionPoint(7);
        v8.slice(v8);
FuzzerInjectionPoint(8);
        function f10() {
FuzzerInjectionPoint(9);
            return f10;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1("55855", "55855", f1());
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);