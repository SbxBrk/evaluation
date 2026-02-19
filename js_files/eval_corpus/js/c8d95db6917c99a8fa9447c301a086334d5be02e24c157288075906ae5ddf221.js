
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    const v6 = { a: f0 };
FuzzerInjectionPoint(6);
    v6.b = undefined;
FuzzerInjectionPoint(7);
    const v7 = v6.a;
FuzzerInjectionPoint(8);
    v7(v6, f4);
FuzzerInjectionPoint(9);
    v7 === v7;
FuzzerInjectionPoint(10);
    return f4;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);