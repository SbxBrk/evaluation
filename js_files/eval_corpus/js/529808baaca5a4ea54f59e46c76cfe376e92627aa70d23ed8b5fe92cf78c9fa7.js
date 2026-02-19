
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1.4070719685974975];
FuzzerInjectionPoint(2);
const v3 = [2188,2188,2188];
FuzzerInjectionPoint(3);
const v4 = [1.2644270991762465e+308,-1.0,-2.0,-8.49944865618524e+307,-2.3193945613755566e+307,0.33603133448768363,2.0];
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
    return v0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f7() {
FuzzerInjectionPoint(8);
    return v4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f8(a9) {
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v10 = f8();
FuzzerInjectionPoint(13);
function f17(a18, a19, a20) {
FuzzerInjectionPoint(14);
    a18 + a18;
FuzzerInjectionPoint(15);
    try { a20(); } catch (e) {}
FuzzerInjectionPoint(16);
    const v44 = {

        [a18](a24, a25) {
FuzzerInjectionPoint(18);
        },

        p(a27, a28) {
FuzzerInjectionPoint(20);
            return a19;
FuzzerInjectionPoint(21);
        },

        f: 0,

        [4]: a18,

        d: f6,

        [f6]: f6,

        p(a30, a31) {
FuzzerInjectionPoint(27);
            return a18;
FuzzerInjectionPoint(28);
        },

        d: 85,

        ...4,

        b: a19,

        10000: 85,

        10: 1172,

        [v10](a33, a34, a35) {
FuzzerInjectionPoint(35);
        },

        b: v3,

        maxByteLength: 2188,

        257: f7,

        ..."object",

        105: a19,

        arguments: v4,

        set h(a37) {
FuzzerInjectionPoint(43);
        },

        [0]: 257,

        [v3]: a20,

        ["object"](a39, a40) {
FuzzerInjectionPoint(47);
        },

        get a() {
FuzzerInjectionPoint(49);
            return BigInt64Array;
FuzzerInjectionPoint(50);
        },

        maxByteLength: 2188,

        maxByteLength: 4,

        o(a43) {
FuzzerInjectionPoint(54);
            return a43;
FuzzerInjectionPoint(55);
        },

        __proto__: v0,

        10000: BigInt64Array,

    };
FuzzerInjectionPoint(59);
    v44.h = v44;
FuzzerInjectionPoint(60);
    try { v44.includes(); } catch (e) {}
FuzzerInjectionPoint(61);
    class C46 {

    }
FuzzerInjectionPoint(63);
    let v47 = C46.length;
FuzzerInjectionPoint(64);
    const v48 = v47--;
FuzzerInjectionPoint(65);
    const v49 = new C46();
FuzzerInjectionPoint(66);
    const v50 = v49.constructor;
FuzzerInjectionPoint(67);
    function f51(a52) {
FuzzerInjectionPoint(68);
    }
FuzzerInjectionPoint(69);
    %OptimizeFunctionOnNextCall(f51);
FuzzerInjectionPoint(70);
    try { v50(); } catch (e) {}
FuzzerInjectionPoint(71);
    function F54() {
FuzzerInjectionPoint(72);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(73);
    }
FuzzerInjectionPoint(74);
    let v57 = ("b").localeCompare();
FuzzerInjectionPoint(75);
    v57++;
FuzzerInjectionPoint(76);
    for (let [i62, i63] = (() => {
FuzzerInjectionPoint(77);
            0 - 0;
FuzzerInjectionPoint(78);
            return [0, 10];
FuzzerInjectionPoint(79);
        })();

        i62 < i63;

        i62++, i63--) {
FuzzerInjectionPoint(82);
        i63++;
FuzzerInjectionPoint(83);
    }
FuzzerInjectionPoint(84);
    function f72(a73, a74, a75) {
FuzzerInjectionPoint(85);
        ++a74;
FuzzerInjectionPoint(86);
        const v77 = { f: a74 };
FuzzerInjectionPoint(87);
    }
FuzzerInjectionPoint(88);
    f72();
FuzzerInjectionPoint(89);
    ("b").trimEnd().localeCompare(v57);
FuzzerInjectionPoint(90);
    const v83 = new BigInt64Array(1172, 1172, 1172);
FuzzerInjectionPoint(91);
    let v85 = 0;
FuzzerInjectionPoint(92);
    v85++;
FuzzerInjectionPoint(93);
    const v88 = new Int32Array();
FuzzerInjectionPoint(94);
    function f89(a90, a91, a92) {
FuzzerInjectionPoint(95);
        const v96 = {

            [a90](a94, a95) {
FuzzerInjectionPoint(97);
            },

            f: a91,

            [4]: a92,

            __proto__: v83,

            d: a92,

            ...v88,

            b: a91,

            10000: 85,

            [v85]: 1172,

        };
FuzzerInjectionPoint(107);
        return a92;
FuzzerInjectionPoint(108);
    }
FuzzerInjectionPoint(109);
    f89();
FuzzerInjectionPoint(110);
    f89();
FuzzerInjectionPoint(111);
    f89(BigUint64Array);
FuzzerInjectionPoint(112);
    class C100 extends F54 {

    }
FuzzerInjectionPoint(114);
    C100.h = C100;
FuzzerInjectionPoint(115);
    function f101(a102, a103, a104) {
FuzzerInjectionPoint(116);
    }
FuzzerInjectionPoint(117);
    f101.caller;
FuzzerInjectionPoint(118);
    return v48;
FuzzerInjectionPoint(119);
}
FuzzerInjectionPoint(120);
f17(v0, 2188, f6);
FuzzerInjectionPoint(121);
const v107 = f17(BigInt64Array);
FuzzerInjectionPoint(122);
%OptimizeFunctionOnNextCall(f17);
FuzzerInjectionPoint(123);
f17(0, 2188, v107);