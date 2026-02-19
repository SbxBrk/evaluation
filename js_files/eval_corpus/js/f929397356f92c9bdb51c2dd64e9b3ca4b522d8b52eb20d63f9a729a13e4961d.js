
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = {

        get h() {
FuzzerInjectionPoint(4);
            return a2;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    return v4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C5 extends f0 {

    #d = f0;

}
FuzzerInjectionPoint(12);
new C5();