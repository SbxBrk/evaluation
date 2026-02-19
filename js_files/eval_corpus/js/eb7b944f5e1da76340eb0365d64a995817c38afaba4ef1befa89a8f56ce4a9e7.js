
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v5 = {

        d: 5,

        p(a3, a4) {
FuzzerInjectionPoint(5);
            return f0;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    return v5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
class C6 extends f0 {

}
FuzzerInjectionPoint(12);
const v7 = new C6();
FuzzerInjectionPoint(13);
const v9 = ({}).constructor;
FuzzerInjectionPoint(14);
try { v9.defineProperties(v9, v7); } catch (e) {}