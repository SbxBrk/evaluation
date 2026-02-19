
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = [C1];
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    for (const v7 in v2) {
FuzzerInjectionPoint(6);
        try { ("b").localeCompare("padEnd", "byteOffset"); } catch (e) {}
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return C1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = f3(v2, C1, f3);
FuzzerInjectionPoint(11);
f3(v2, v11, v11);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(13);
f3();