
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = {

        p(a2, a3) {
FuzzerInjectionPoint(4);
            return a3;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    return v4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C5 extends f0 {

}
FuzzerInjectionPoint(11);
const v6 = new C5();
FuzzerInjectionPoint(12);
v6.d = v6;
FuzzerInjectionPoint(13);
const v8 = ({}).constructor;
FuzzerInjectionPoint(14);
v8.defineProperties(v8, v6);