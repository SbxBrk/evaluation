
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
class C2 {

    m(a4, a5) {
FuzzerInjectionPoint(4);
    }

    536870888;

    static {
FuzzerInjectionPoint(7);
        try { this(); } catch (e) {}
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C2();
FuzzerInjectionPoint(11);
class C12 {

}
FuzzerInjectionPoint(13);
function f14(a15, a16) {
FuzzerInjectionPoint(14);
    a15[Symbol] = f14;
FuzzerInjectionPoint(15);
    const v20 = {

        [a15]: a15,

        d: WeakSet,

        [WeakSet]: a16,

        h: "undefined",

        p(a18, a19) {
FuzzerInjectionPoint(21);
        },

        b: "undefined",

        [a16]: WeakSet,

        b: C12,

    };
FuzzerInjectionPoint(26);
    return a15;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
const v23 = new Uint8Array(255);
FuzzerInjectionPoint(29);
v23.find(f14);
FuzzerInjectionPoint(30);
const v26 = {};
FuzzerInjectionPoint(31);
gc();