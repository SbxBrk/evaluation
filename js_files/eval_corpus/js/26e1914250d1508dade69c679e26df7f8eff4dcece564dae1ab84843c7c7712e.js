
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    set e(a2) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
const v3 = new C0();
FuzzerInjectionPoint(6);
let v5 = 0.2405800562842666;
FuzzerInjectionPoint(7);
({"d":WeakMap,"e":C0,"h":C0,...v5} = v3);