
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 200;
FuzzerInjectionPoint(2);
for (; v0--;) {
FuzzerInjectionPoint(3);
    function F2() {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v4 = new F2();
FuzzerInjectionPoint(7);
    class C5 extends F2 {

        static get PI() {
FuzzerInjectionPoint(9);
            v4.of();
FuzzerInjectionPoint(10);
            F2 * this;
FuzzerInjectionPoint(11);
        }

    }
FuzzerInjectionPoint(13);
}