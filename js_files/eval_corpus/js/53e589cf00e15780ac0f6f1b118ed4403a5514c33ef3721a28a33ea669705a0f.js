
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    [135.54224513105692] = -2147483647;

}
FuzzerInjectionPoint(4);
const v4 = new C3();
FuzzerInjectionPoint(5);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
    const v11 = {

        ...a8,

        ...v4,

        set d(a10) {
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return v11;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f5(C3, "object", f5());