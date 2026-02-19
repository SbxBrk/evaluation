
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = {

        set g(a2) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    return v3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C4 extends f0 {

    #d = f0;

}
FuzzerInjectionPoint(11);
const v5 = new C4();
FuzzerInjectionPoint(12);
const v6 = { ...v5 };