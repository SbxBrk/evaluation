
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(3);
        if (!(v5 >= "a")) {
FuzzerInjectionPoint(4);
            const v8 = v5 ** 0.0;
FuzzerInjectionPoint(5);
            v8 || v8;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return a4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v10 = f1("a", f1, f1);
FuzzerInjectionPoint(11);
f1("a", v10, f1);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1(v10, f1, "a");
FuzzerInjectionPoint(14);