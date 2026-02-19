
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    return Uint8ClampedArray;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Uint8ClampedArray.toString = f2;
FuzzerInjectionPoint(5);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(7);
        a11 & a11;
FuzzerInjectionPoint(8);
        return -a11;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    try { f8(f8, 2, Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(11);
    f8();
FuzzerInjectionPoint(12);
    return a5;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f4(2, f2, f4());
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(16);
f4(f4, f4, f2);
FuzzerInjectionPoint(17);