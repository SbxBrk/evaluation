
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f5() {
FuzzerInjectionPoint(2);
    return 128;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C9 extends Date().constructor {

}
FuzzerInjectionPoint(6);
Uint8Array.valueOf = f5;