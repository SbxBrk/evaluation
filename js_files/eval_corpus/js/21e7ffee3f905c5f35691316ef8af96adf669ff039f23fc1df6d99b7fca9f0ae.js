
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1140;
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    let v4 = 2;
FuzzerInjectionPoint(4);
    v4++;
FuzzerInjectionPoint(5);
    const v6 = v4 * v0;
FuzzerInjectionPoint(6);
    const v8 = Math.atanh(v0);
FuzzerInjectionPoint(7);
    v8 >> v8;
FuzzerInjectionPoint(8);
    ++v0;
FuzzerInjectionPoint(9);
    return a3 - v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v12 = f1();
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1(v0, v12);
FuzzerInjectionPoint(15);