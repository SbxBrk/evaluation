
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return f2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f3(a4) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v5 = f3();
FuzzerInjectionPoint(8);
function f12(a13, a14, a15) {
FuzzerInjectionPoint(9);
    let v16;
FuzzerInjectionPoint(10);
    try { v16 = a15(4, 4); } catch (e) {}
FuzzerInjectionPoint(11);
    const v36 = {

        [a13](a18, a19) {
FuzzerInjectionPoint(13);
        },

        p(a21, a22) {
FuzzerInjectionPoint(15);
            return a14;
FuzzerInjectionPoint(16);
        },

        f: 0,

        [4]: a13,

        d: f2,

        [f2]: f2,

        p(a24, a25) {
FuzzerInjectionPoint(22);
            return a14;
FuzzerInjectionPoint(23);
        },

        d: 85,

        ...4,

        b: a14,

        10000: 85,

        10: 1172,

        [v5](a27, a28, a29) {
FuzzerInjectionPoint(30);
        },

        b: v0,

        set h(a31) {
FuzzerInjectionPoint(33);
        },

        [0]: 257,

        [v0]: a15,

        ["object"](a33, a34) {
FuzzerInjectionPoint(37);
        },

        get a() {
FuzzerInjectionPoint(39);
            return v0;
FuzzerInjectionPoint(40);
        },

        10000: BigInt64Array,

    };
FuzzerInjectionPoint(43);
    v36.h = v36;
FuzzerInjectionPoint(44);
    let v37;
FuzzerInjectionPoint(45);
    try { v37 = v36.includes(a14, f2, a15, v16, a14); } catch (e) {}
FuzzerInjectionPoint(46);
    class C38 {

    }
FuzzerInjectionPoint(48);
    C38.length;
FuzzerInjectionPoint(49);
    new C38();
FuzzerInjectionPoint(50);
    function F41() {
FuzzerInjectionPoint(51);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(52);
    }
FuzzerInjectionPoint(53);
    const v44 = ("b").localeCompare();
FuzzerInjectionPoint(54);
    const v45 = ("b").trimEnd();
FuzzerInjectionPoint(55);
    const v46 = v45.localeCompare(v44, v37);
FuzzerInjectionPoint(56);
    ("b").indexOf(a15);
FuzzerInjectionPoint(57);
    class C48 extends F41 {

    }
FuzzerInjectionPoint(59);
    C48.h = C48;
FuzzerInjectionPoint(60);
    function f49(a50, a51, a52) {
FuzzerInjectionPoint(61);
        const v54 = {

            get e() {
FuzzerInjectionPoint(63);
                return F41;
FuzzerInjectionPoint(64);
            },

        };
FuzzerInjectionPoint(66);
        return 0;
FuzzerInjectionPoint(67);
    }
FuzzerInjectionPoint(68);
    f49.caller;
FuzzerInjectionPoint(69);
    function f56() {
FuzzerInjectionPoint(70);
        return C38;
FuzzerInjectionPoint(71);
    }
FuzzerInjectionPoint(72);
    %OptimizeMaglevOnNextCall(f56);
FuzzerInjectionPoint(73);
    function F57(a59, a60) {
FuzzerInjectionPoint(74);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(75);
    }
FuzzerInjectionPoint(76);
    try { F57(v46, BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(77);
    return v45;
FuzzerInjectionPoint(78);
}
FuzzerInjectionPoint(79);
f12(257, BigInt64Array, f2);
FuzzerInjectionPoint(80);
f12(BigInt64Array);
FuzzerInjectionPoint(81);
%OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(82);
f12();