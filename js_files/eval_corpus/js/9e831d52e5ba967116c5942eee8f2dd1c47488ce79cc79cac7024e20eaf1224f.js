
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    let v5 = Math.acos(16);
FuzzerInjectionPoint(3);
    v5--;
FuzzerInjectionPoint(4);
    const v7 = Math.asin(-9223372036854775808);
FuzzerInjectionPoint(5);
    class C8 {

    }
FuzzerInjectionPoint(7);
    C8.isPrototypeOf(v7);
FuzzerInjectionPoint(8);
    return v5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v10 = f0();
FuzzerInjectionPoint(11);
f0(f0);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(v10);