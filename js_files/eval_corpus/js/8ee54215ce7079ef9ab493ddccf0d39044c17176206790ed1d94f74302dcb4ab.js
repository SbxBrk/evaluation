
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v3 = 0 / 0;
FuzzerInjectionPoint(4);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
    try { a6(C0, a6, a6); } catch (e) {}
FuzzerInjectionPoint(6);
    a8.name;
FuzzerInjectionPoint(7);
    return f5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f5.g = -1000.0;
FuzzerInjectionPoint(10);
const v11 = f5(f5, f5, Uint16Array);
FuzzerInjectionPoint(11);
v11.g = v3;
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(13);
f5(v11, Uint16Array, f5);