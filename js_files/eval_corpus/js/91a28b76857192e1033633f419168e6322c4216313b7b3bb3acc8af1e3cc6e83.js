
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f5(a6, a7) {
FuzzerInjectionPoint(4);
    a6[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(5);
    const v13 = {

        [a6]: a6,

        d: WeakSet,

        [WeakSet]: a7,

        h: "Dpc",

        p(a11, a12) {
FuzzerInjectionPoint(11);
        },

        b: "undefined",

        e: 5,

        [a7]: WeakSet,

        b: C2,

    };
FuzzerInjectionPoint(17);
    return a6;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f5(f5);
FuzzerInjectionPoint(20);
const v17 = new Uint8Array(255);
FuzzerInjectionPoint(21);
v17.find(f5);