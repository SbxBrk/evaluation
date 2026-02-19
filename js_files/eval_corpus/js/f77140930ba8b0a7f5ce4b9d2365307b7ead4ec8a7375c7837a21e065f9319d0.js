
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v1 = [v0,v0,v0];
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    return f4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f5(a6) {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = f5(f4);
FuzzerInjectionPoint(9);
let v11 = 1172;
FuzzerInjectionPoint(10);
function f12() {
FuzzerInjectionPoint(11);
    function f13(a14) {
FuzzerInjectionPoint(12);
        return 85;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v16 = f13 * 23588;
FuzzerInjectionPoint(15);
    v16 - v16;
FuzzerInjectionPoint(16);
    Math.cbrt(23588);
FuzzerInjectionPoint(17);
    v16 ** v16;
FuzzerInjectionPoint(18);
    return v7;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f12();
FuzzerInjectionPoint(21);
f12();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(23);
f12();
FuzzerInjectionPoint(24);
v11++;
FuzzerInjectionPoint(25);
function f26(a27, a28, a29) {
FuzzerInjectionPoint(26);
    try { a29(); } catch (e) {}
FuzzerInjectionPoint(27);
    const v50 = {

        [a27](a32, a33) {
FuzzerInjectionPoint(29);
        },

        p(a35, a36) {
FuzzerInjectionPoint(31);
            return a27;
FuzzerInjectionPoint(32);
        },

        f: 0,

        [4]: a27,

        d: f4,

        [f4]: f4,

        p(a38, a39) {
FuzzerInjectionPoint(38);
            return a39;
FuzzerInjectionPoint(39);
        },

        d: 85,

        ...4,

        b: a28,

        10000: 85,

        10: v11,

        [v7](a41, a42, a43) {
FuzzerInjectionPoint(46);
        },

        b: v1,

        set h(a45) {
FuzzerInjectionPoint(49);
        },

        [0]: 257,

        [v0]: a29,

        ["object"](a47, a48) {
FuzzerInjectionPoint(53);
        },

        get a() {
FuzzerInjectionPoint(55);
            return this;
FuzzerInjectionPoint(56);
        },

        10000: BigInt64Array,

    };
FuzzerInjectionPoint(59);
    let v51;
FuzzerInjectionPoint(60);
    try { v51 = v50.includes(); } catch (e) {}
FuzzerInjectionPoint(61);
    v51 ?? v51;
FuzzerInjectionPoint(62);
    class C53 {

    }
FuzzerInjectionPoint(64);
    new C53();
FuzzerInjectionPoint(65);
    function F55() {
FuzzerInjectionPoint(66);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(67);
    }
FuzzerInjectionPoint(68);
    ("b").trimEnd();
FuzzerInjectionPoint(69);
    let v60;
FuzzerInjectionPoint(70);
    try { v60 = ("b").indexOf("object"); } catch (e) {}
FuzzerInjectionPoint(71);
    v60 >> v60;
FuzzerInjectionPoint(72);
    class C62 extends F55 {

        toString(a64, a65, a66, a67) {
FuzzerInjectionPoint(74);
        }

        set a(a69) {
FuzzerInjectionPoint(76);
        }

    }
FuzzerInjectionPoint(78);
    C62.h = C62;
FuzzerInjectionPoint(79);
    function f70(a71, a72, a73) {
FuzzerInjectionPoint(80);
        const v75 = {

            get e() {
FuzzerInjectionPoint(82);
                return F55;
FuzzerInjectionPoint(83);
            },

        };
FuzzerInjectionPoint(85);
        return "repeat";
FuzzerInjectionPoint(86);
    }
FuzzerInjectionPoint(87);
    f70("repeat");
FuzzerInjectionPoint(88);
    const v77 = C53?.constructor;
FuzzerInjectionPoint(89);
    v77();
FuzzerInjectionPoint(90);
    v77();
FuzzerInjectionPoint(91);
    function F80(a82, a83) {
FuzzerInjectionPoint(92);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(93);
    }
FuzzerInjectionPoint(94);
    try { F80(); } catch (e) {}
FuzzerInjectionPoint(95);
}
FuzzerInjectionPoint(96);
f26();
FuzzerInjectionPoint(97);
f26(BigInt64Array);
FuzzerInjectionPoint(98);
%OptimizeFunctionOnNextCall(f26);
FuzzerInjectionPoint(99);
f26();