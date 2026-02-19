
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = -0.0;
FuzzerInjectionPoint(3);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
        v5++;
FuzzerInjectionPoint(5);
        --v4;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v8 = f0();
FuzzerInjectionPoint(10);
const v9 = f0(v8, v8, v8);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(v9);
FuzzerInjectionPoint(12);
f0(v8, v8, v9);
FuzzerInjectionPoint(13);