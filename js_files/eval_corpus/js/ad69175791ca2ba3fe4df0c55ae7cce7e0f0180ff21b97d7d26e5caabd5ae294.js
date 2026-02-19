
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(3);
        a5 = v6 !== a3;
FuzzerInjectionPoint(4);
        const v8 = ("55855").repeat();
FuzzerInjectionPoint(5);
        v8.slice(v8);
FuzzerInjectionPoint(6);
        function f10() {
FuzzerInjectionPoint(7);
            return a5;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return "55855";
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2(15);
FuzzerInjectionPoint(13);
const v12 = f2(15);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(15);
f2(v12, "55855", v12);
FuzzerInjectionPoint(16);