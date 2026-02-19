
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3) {
FuzzerInjectionPoint(5);
    const v5 = -65535n & -65535n;
FuzzerInjectionPoint(6);
    let v6 = -14335n;
FuzzerInjectionPoint(7);
    f1();
FuzzerInjectionPoint(8);
    v6++;
FuzzerInjectionPoint(9);
    v5 ?? 2018;
FuzzerInjectionPoint(10);
    return v6;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2(f1);
FuzzerInjectionPoint(13);
f2(-65535n);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);