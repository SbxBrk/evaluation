
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(4);
    return { ...a4, 10000: C1 };
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2(C1, f2(C1, "3"));