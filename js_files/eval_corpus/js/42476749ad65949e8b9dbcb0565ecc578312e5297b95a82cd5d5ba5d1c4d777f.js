
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 {

}
FuzzerInjectionPoint(5);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(6);
    return { 257: C1, 6: Map, 1073741824: C0, ...a3 };
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(f2(C0, C1, C1));