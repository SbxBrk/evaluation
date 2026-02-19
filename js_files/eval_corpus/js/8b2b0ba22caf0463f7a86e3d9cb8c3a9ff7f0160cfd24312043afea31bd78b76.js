
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v5 = -4294967297;
FuzzerInjectionPoint(3);
    v5--;
FuzzerInjectionPoint(4);
    const v8 = v5 & a2;
FuzzerInjectionPoint(5);
    const v9 = 729.4721274606268 | v8;
FuzzerInjectionPoint(6);
    Uint8ClampedArray = a3;
FuzzerInjectionPoint(7);
    v9 << a2;
FuzzerInjectionPoint(8);
    return v8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);