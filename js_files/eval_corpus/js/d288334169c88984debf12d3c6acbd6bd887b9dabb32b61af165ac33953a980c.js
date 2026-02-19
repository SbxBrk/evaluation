
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = /W/dsgi;
FuzzerInjectionPoint(3);
    eval(v4);
FuzzerInjectionPoint(4);
    let v7 = -174286439;
FuzzerInjectionPoint(5);
    f0 << 268435441;
FuzzerInjectionPoint(6);
    ++v7;
FuzzerInjectionPoint(7);
    let v11 = !v7;
FuzzerInjectionPoint(8);
    --v11;
FuzzerInjectionPoint(9);
    return v4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v13 = f0(f0, f0, f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(v13, v13, v13);
FuzzerInjectionPoint(15);