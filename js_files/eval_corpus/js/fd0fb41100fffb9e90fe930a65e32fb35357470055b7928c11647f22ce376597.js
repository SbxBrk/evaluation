
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    const v6 = {

        [a4]: a4,

        d: WeakSet,

        [WeakSet]: a5,

        h: "Dpc",

        [a5]: WeakSet,

        b: C0,

    };
FuzzerInjectionPoint(12);
    class C9 {

        [135.54224513105692] = -2147483647;

    }
FuzzerInjectionPoint(15);
    const v10 = new C9();
FuzzerInjectionPoint(16);
    function f11(a12, a13, a14) {
FuzzerInjectionPoint(17);
        const v17 = {

            ...a14,

            ...v10,

            set d(a16) {

            },

        };
FuzzerInjectionPoint(23);
    }

    f11();
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f3();
FuzzerInjectionPoint(27);
const v22 = new Uint8Array(255);
FuzzerInjectionPoint(28);
v22.find(f3);