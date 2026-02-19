
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    let v7 = 2;
FuzzerInjectionPoint(5);
    const v8 = v7 * 1140;
FuzzerInjectionPoint(6);
    --v7;
FuzzerInjectionPoint(7);
    a5 - v8;
FuzzerInjectionPoint(8);
    Math.sqrt(1140);
FuzzerInjectionPoint(9);
    return v7;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3(C2, C2);
FuzzerInjectionPoint(12);
f3(0.9987684019330763, C2);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(14);
f3();