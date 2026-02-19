
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    class C3 {

    }
FuzzerInjectionPoint(4);
    try { C3.call(f1); } catch (e) {}
FuzzerInjectionPoint(5);
    for (let i8 = 0, i9 = 10; i8 < i9; i8++, i9--) {
FuzzerInjectionPoint(6);
        256 instanceof Uint8ClampedArray;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return a2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1(f1);