
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = {

        set h(a2) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    return v3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v4 = f0();
FuzzerInjectionPoint(9);
class C5 extends f0 {

    [v4];

}
FuzzerInjectionPoint(12);
new C5();
FuzzerInjectionPoint(13);
new C5();