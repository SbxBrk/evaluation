
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f5(a6, a7) {
FuzzerInjectionPoint(4);
    const v11 = {

        [a6]: a6,

        d: WeakSet,

        [WeakSet]: a7,

        h: "Dpc",

        ...a6,

        p(a9, a10) {
FuzzerInjectionPoint(11);
            return 5;
FuzzerInjectionPoint(12);
        },

        b: "undefined",

        e: 5,

        [a7]: WeakSet,

        b: C2,

    };
FuzzerInjectionPoint(18);
    return a6;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f5(f5, WeakSet);
FuzzerInjectionPoint(21);
const v15 = new Uint8Array(255);
FuzzerInjectionPoint(22);
v15.find(f5);