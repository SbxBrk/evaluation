
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f10() {
FuzzerInjectionPoint(2);
    return Float32Array;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C18 {

    constructor(a20, a21, a22, a23) {
FuzzerInjectionPoint(6);
        new.target[Symbol] = f10;
FuzzerInjectionPoint(7);
    }

}