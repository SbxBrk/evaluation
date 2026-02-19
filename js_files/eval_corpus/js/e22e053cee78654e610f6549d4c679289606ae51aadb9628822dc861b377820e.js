
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/C*/udgi;
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    a4 ?? a4;
FuzzerInjectionPoint(6);
    const v9 = new Date();
FuzzerInjectionPoint(7);
    const v16 = {

        set h(a12) {
FuzzerInjectionPoint(9);
        },

        [-44937n](a14, a15) {
FuzzerInjectionPoint(11);
        },

        4294967296: undefined,

        [v9]: undefined,

    };
FuzzerInjectionPoint(15);
    const v17 = a5 ?? a5;
FuzzerInjectionPoint(16);
    v17 ?? v17;
FuzzerInjectionPoint(17);
    const v19 = {

        [a4]: a4,

        d: WeakSet,

        [WeakSet]: a5,

        h: a4,

        [a5]: WeakSet,

        b: C1,

    };
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
const v22 = new Uint8Array(255);
FuzzerInjectionPoint(27);
v22.find(f3);