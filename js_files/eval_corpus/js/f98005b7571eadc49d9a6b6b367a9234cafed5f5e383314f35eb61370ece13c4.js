
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    static m(a4) {
FuzzerInjectionPoint(3);
        const v6 = { 1: arguments };
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
function f11() {
FuzzerInjectionPoint(7);
    const v13 = new Uint8Array();
FuzzerInjectionPoint(8);
    g = v13.length;
FuzzerInjectionPoint(9);
    return 255;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f11();
FuzzerInjectionPoint(12);
f11();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(14);
f11();