
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    const t3 = 255;
FuzzerInjectionPoint(5);
    t3[Int16Array] >>>= Math.sqrt(1140);
FuzzerInjectionPoint(6);
    return a5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = f3();
FuzzerInjectionPoint(9);
f3(v9, v9);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
f3(Int16Array, 255);
FuzzerInjectionPoint(12);