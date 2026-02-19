
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = -41082n <= -41082n;
FuzzerInjectionPoint(3);
    e = v5;
FuzzerInjectionPoint(4);
    return v5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f7() {
FuzzerInjectionPoint(7);
    const v8 = new f1(-41082n, f1, f1);
FuzzerInjectionPoint(8);
    return v8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f7();
FuzzerInjectionPoint(11);
f7();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(13);
f7();
FuzzerInjectionPoint(14);