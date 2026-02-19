
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array(Uint32Array);
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
const v3 = [C2];
FuzzerInjectionPoint(5);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
    for (const v8 in v3) {
FuzzerInjectionPoint(7);
        const v9 = v8.constructor;
FuzzerInjectionPoint(8);
        try { new v9(v1); } catch (e) {}
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f4(f4, v1, C2);
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(15);
f4();