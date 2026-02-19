
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3) {
FuzzerInjectionPoint(5);
    let v4 = -65537;
FuzzerInjectionPoint(6);
    while (v4 < 4) {
FuzzerInjectionPoint(7);
        v4++;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v8 = { [-2]: f0 };
FuzzerInjectionPoint(10);
    return v4;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);