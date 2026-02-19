
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float64Array();
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
        v1[v6];
FuzzerInjectionPoint(5);
        for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(6);
            const v10 = ("55855").repeat();
FuzzerInjectionPoint(7);
            v10.slice(v10);
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a3;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2(v1, v1, f2);
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);