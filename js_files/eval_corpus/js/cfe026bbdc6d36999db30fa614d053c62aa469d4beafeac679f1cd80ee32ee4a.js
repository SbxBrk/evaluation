
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
        const v7 = "p" + v5;
FuzzerInjectionPoint(5);
        const v9 = [v7];
FuzzerInjectionPoint(6);
        Reflect.apply(("p").charCodeAt, v0, v9);
FuzzerInjectionPoint(7);
        v7[1];
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return v0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1(v0, f1, f1);
FuzzerInjectionPoint(12);
const v14 = f1();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1(v14, v14, v14);
FuzzerInjectionPoint(15);