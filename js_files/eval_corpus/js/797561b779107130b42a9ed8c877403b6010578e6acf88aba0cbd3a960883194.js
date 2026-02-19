
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(3);
        v6 **= v6;
FuzzerInjectionPoint(4);
        const t3 = "9";
FuzzerInjectionPoint(5);
        t3.length += v6;
FuzzerInjectionPoint(6);
        const v7 = ("55855").repeat();
FuzzerInjectionPoint(7);
        v7.slice(v7);
FuzzerInjectionPoint(8);
        function f9() {
FuzzerInjectionPoint(9);
            return v7;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);