
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/(?<a>)?/ugi;
FuzzerInjectionPoint(2);
function f6() {
FuzzerInjectionPoint(3);
    const v7 = [536870912,4];
FuzzerInjectionPoint(4);
    for (let i10 = 0, i11 = 10; i10;) {
FuzzerInjectionPoint(5);
        v7 / v7;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return v7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f6();
FuzzerInjectionPoint(10);
f6();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(12);
f6();
FuzzerInjectionPoint(13);