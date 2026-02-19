
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    class C4 {

        constructor(a6, a7) {
FuzzerInjectionPoint(5);
            class C8 {

            }
FuzzerInjectionPoint(7);
            C8.prototype;
FuzzerInjectionPoint(8);
        }

    }
FuzzerInjectionPoint(10);
    new C4(this, a2);
FuzzerInjectionPoint(11);
    new C4();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v12 = new F0();
FuzzerInjectionPoint(14);
const v13 = new F0();
FuzzerInjectionPoint(15);
new F0(v13, v12);