
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v4 = new Uint32Array(3127);
FuzzerInjectionPoint(3);
    function f7(a8, a9, a10, a11) {
FuzzerInjectionPoint(4);
        a11[520];
FuzzerInjectionPoint(5);
        return a11;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v13 = f7(9, 9, BigInt64Array, v4);
FuzzerInjectionPoint(8);
    v13[1434] = v13;
FuzzerInjectionPoint(9);
    f7(2455, 3127, BigInt64Array, v13);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);