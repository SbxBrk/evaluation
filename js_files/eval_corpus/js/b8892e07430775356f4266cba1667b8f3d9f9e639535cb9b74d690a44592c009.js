
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = new Uint8ClampedArray(C0, Uint8ClampedArray, C0);
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(6);
        [C0];
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    v2[9] = undefined;
FuzzerInjectionPoint(9);
    return a4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(14);
f3();