
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    b;

}
FuzzerInjectionPoint(4);
const v1 = new C0();
FuzzerInjectionPoint(5);
function f2() {
FuzzerInjectionPoint(6);
    const v9 = {

        m(a4, a5) {
FuzzerInjectionPoint(8);
            try {
FuzzerInjectionPoint(9);
                super.o();
FuzzerInjectionPoint(10);
            } catch(e7) {
FuzzerInjectionPoint(11);
                e7.stack;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            return a4;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    v9.m();
FuzzerInjectionPoint(17);
    return v9;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
v1.valueOf = f2;
FuzzerInjectionPoint(20);
delete v1.b;
FuzzerInjectionPoint(21);
Math.cos(v1);