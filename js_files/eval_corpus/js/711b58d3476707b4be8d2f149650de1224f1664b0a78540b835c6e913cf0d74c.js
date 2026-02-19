
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v5 = 268435456;
FuzzerInjectionPoint(3);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
        const t3 = 0;
FuzzerInjectionPoint(5);
        t3.length = 0;
FuzzerInjectionPoint(6);
        v5 &= 255;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return a2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v8 = f1(f1);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(v8(f1));
FuzzerInjectionPoint(12);
v8();
FuzzerInjectionPoint(13);