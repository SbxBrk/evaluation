
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int16Array.length = Int16Array;
FuzzerInjectionPoint(2);
const v5 = new Int16Array();
FuzzerInjectionPoint(3);
new BigInt64Array();
FuzzerInjectionPoint(4);
({ execution: "async", type: "minor" }).execution;
FuzzerInjectionPoint(5);
SharedArrayBuffer.a = SharedArrayBuffer;
FuzzerInjectionPoint(6);
try {
FuzzerInjectionPoint(7);
    SharedArrayBuffer.slice();
FuzzerInjectionPoint(8);
} catch(e17) {
FuzzerInjectionPoint(9);
    e17.name = e17;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f18(a19, a20, a21, a22) {
FuzzerInjectionPoint(12);
    const v29 = {

        3: a21,

        o(a24, a25) {
FuzzerInjectionPoint(15);
            a24 >>> a24;
FuzzerInjectionPoint(16);
            return this;
FuzzerInjectionPoint(17);
        },

        set a(a28) {
FuzzerInjectionPoint(19);
        },

        a: a22,

        [a20]: a20,

        b: 256,

        e: 256,

        ...v5,

    };
FuzzerInjectionPoint(26);
    return v29;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f18();
FuzzerInjectionPoint(29);
f18(7n);
FuzzerInjectionPoint(30);
f18(41231n, 256);
FuzzerInjectionPoint(31);
function f33() {
FuzzerInjectionPoint(32);
    return Math.ceil(f33);
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f33 >>> f33;
FuzzerInjectionPoint(35);
function f37() {
FuzzerInjectionPoint(36);
    const v38 = [f37];
FuzzerInjectionPoint(37);
    const v39 = v38?.at;
FuzzerInjectionPoint(38);
    try { new v39(f33); } catch (e) {}
FuzzerInjectionPoint(39);
    -19990 | -19990;
FuzzerInjectionPoint(40);
    function f43(a44, a45) {
FuzzerInjectionPoint(41);
        a44 - a44;
FuzzerInjectionPoint(42);
        try { a45.bind("minor"); } catch (e) {}
FuzzerInjectionPoint(43);
        return a44;
FuzzerInjectionPoint(44);
    }
FuzzerInjectionPoint(45);
    const v48 = f43?.constructor;
FuzzerInjectionPoint(46);
    try { new v48(SharedArrayBuffer); } catch (e) {}
FuzzerInjectionPoint(47);
    const v56 = {

        b: Int16Array,

        type: "minor",

        ...f33,

        set e(a53) {
FuzzerInjectionPoint(52);
            super[f43] = -19990;
FuzzerInjectionPoint(53);
        },

        ["-2057276655"](a55) {
FuzzerInjectionPoint(55);
            super.c = v38;
FuzzerInjectionPoint(56);
        },

        __proto__: v38,

    };
FuzzerInjectionPoint(59);
    let v57 = f43(-19990, WeakMap, ...v38, ...v56);
FuzzerInjectionPoint(60);
    v57++;
FuzzerInjectionPoint(61);
    return v57;
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
f37();
FuzzerInjectionPoint(64);
f37();
FuzzerInjectionPoint(65);
%OptimizeMaglevOnNextCall(f37);
FuzzerInjectionPoint(66);
f37();