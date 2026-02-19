
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(2676);
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    return { ...v2, 1073741824: C3, ...a5 };
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4(f4(v2, v2, v2));