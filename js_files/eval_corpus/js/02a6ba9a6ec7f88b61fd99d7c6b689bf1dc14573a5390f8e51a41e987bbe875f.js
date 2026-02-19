
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v14 = {

        f: 16,

        valueOf(a5, a6) {
FuzzerInjectionPoint(5);
            a5 ?? a5;
FuzzerInjectionPoint(6);
            ("sync").toString();
FuzzerInjectionPoint(7);
            gc({ execution: "sync", type: "minor" });
FuzzerInjectionPoint(8);
            return 2.814193789850467;
FuzzerInjectionPoint(9);
        },

        [1073741824]: 1073741824,

    };
FuzzerInjectionPoint(12);
    return v14;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v15 = f0();
FuzzerInjectionPoint(15);
const v16 = f0();
FuzzerInjectionPoint(16);
f0[1073741824];
FuzzerInjectionPoint(17);
function f18(a19, a20) {
FuzzerInjectionPoint(18);
    const v23 = {

        d: a20,

        b: f0,

        ...a19,

        get c() {
FuzzerInjectionPoint(23);
            a20--;
FuzzerInjectionPoint(24);
            return f0;
FuzzerInjectionPoint(25);
        },

    };
FuzzerInjectionPoint(27);
    return v23;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
const v25 = f18(f18(v16, v15), v16);
FuzzerInjectionPoint(30);
121 >>> 121;
FuzzerInjectionPoint(31);
with (v25) {
FuzzerInjectionPoint(32);
    f = b;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
(121)[97];
FuzzerInjectionPoint(35);
v25.a = 1137335585n;
FuzzerInjectionPoint(36);
function f34(a35, a36) {
FuzzerInjectionPoint(37);
    const v37 = {

        f: WeakSet,

        e: WeakSet,

        [a35]: a35,

        d: WeakSet,

        [WeakSet]: a36,

        c: WeakSet,

    };
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
class C38 {

    constructor(a40, a41) {
FuzzerInjectionPoint(48);
    }

}