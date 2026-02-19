
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = 0, i3 = 10; i3; i3--) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(4);
    const v14 = Math.max(a11, a11);
FuzzerInjectionPoint(5);
    class C15 {

    }
FuzzerInjectionPoint(7);
    v14 % v14;
FuzzerInjectionPoint(8);
    return a11;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v17 = f9();
FuzzerInjectionPoint(11);
f9();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(13);
f9(v17, v17, f9);