
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v5 = -4294967297;
FuzzerInjectionPoint(3);
    const v6 = v5--;
FuzzerInjectionPoint(4);
    const v7 = v5 & a2;
FuzzerInjectionPoint(5);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const t6 = 13;
FuzzerInjectionPoint(8);
    t6.b = v7;
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1(13, f1, 13);
FuzzerInjectionPoint(12);
const v10 = f1();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1(v10, v10, f1);
FuzzerInjectionPoint(15);