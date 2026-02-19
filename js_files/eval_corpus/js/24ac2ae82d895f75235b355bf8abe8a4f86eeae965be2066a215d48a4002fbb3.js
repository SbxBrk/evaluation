
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    Math.expm1(Array());
FuzzerInjectionPoint(4);
    function f10() {
FuzzerInjectionPoint(5);
        const v11 = [11,-46062,11,8402];
FuzzerInjectionPoint(6);
        v11[4] = v11;
FuzzerInjectionPoint(7);
        for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(8);
            const v13 = v11[v12];
FuzzerInjectionPoint(9);
            v13 * v13;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return v11;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f10();
FuzzerInjectionPoint(14);
    f10();
FuzzerInjectionPoint(15);
    this.e = a5;
FuzzerInjectionPoint(16);
    this.f = 8n;
FuzzerInjectionPoint(17);
    Math.exp(0.006747058553866703);
FuzzerInjectionPoint(18);
    function F20(a22) {
FuzzerInjectionPoint(19);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    const v23 = new F20();
FuzzerInjectionPoint(22);
    v23[Symbol.hasInstance] = Array;
FuzzerInjectionPoint(23);
    try {
FuzzerInjectionPoint(24);
        v23 instanceof v23;
FuzzerInjectionPoint(25);
    } catch(e27) {
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    this.c = -64833n;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
const v28 = new F3(-9007199254740991n);
FuzzerInjectionPoint(30);
for (const v30 in "toTimeString") {
FuzzerInjectionPoint(31);
    const t30 = v30.constructor;
FuzzerInjectionPoint(32);
    const v32 = new t30();
FuzzerInjectionPoint(33);
    function f33(a34) {
FuzzerInjectionPoint(34);
        function f36(a37) {
FuzzerInjectionPoint(35);
            return Math.PI;
FuzzerInjectionPoint(36);
        }
FuzzerInjectionPoint(37);
        Object.defineProperty(Math, "toString", { configurable: true, enumerable: true, value: f36 });
FuzzerInjectionPoint(38);
        return f36;
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    v32.toString = f33;
FuzzerInjectionPoint(41);
    JSON.stringify(v32);
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
let v41 = new F3(8n);
FuzzerInjectionPoint(44);
function f42(a43) {
FuzzerInjectionPoint(45);
    const v44 = {};
FuzzerInjectionPoint(46);
    return a43;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
v41.toString = f42;
FuzzerInjectionPoint(49);
const v45 = new F3(8n);
FuzzerInjectionPoint(50);
function f46() {
FuzzerInjectionPoint(51);
    -64833n << -64833n;
FuzzerInjectionPoint(52);
    function f49() {
FuzzerInjectionPoint(53);
        function f50(a51, a52, a53) {
FuzzerInjectionPoint(54);
            (typeof a52).small();
FuzzerInjectionPoint(55);
            return "NEGATIVE_INFINITY";
FuzzerInjectionPoint(56);
        }
FuzzerInjectionPoint(57);
        f50(f50, "NEGATIVE_INFINITY");
FuzzerInjectionPoint(58);
        return f50();
FuzzerInjectionPoint(59);
    }
FuzzerInjectionPoint(60);
    f49();
FuzzerInjectionPoint(61);
    return f49();
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
v45[Symbol.toPrimitive] = f46;
FuzzerInjectionPoint(64);
const v62 = [-9007199254740992,-11252,2,2147483647,-24701,-12,3,188359124];
FuzzerInjectionPoint(65);
[4294967295,1576329373];
FuzzerInjectionPoint(66);
[257];
FuzzerInjectionPoint(67);
function f66(a67) {
FuzzerInjectionPoint(68);
    const v68 = {};
FuzzerInjectionPoint(69);
    v68[65536] = v68;
FuzzerInjectionPoint(70);
    v68[65536] = Uint32Array;
FuzzerInjectionPoint(71);
    v68[65536] = v68;
FuzzerInjectionPoint(72);
    return "toTimeString";
FuzzerInjectionPoint(73);
}
FuzzerInjectionPoint(74);
f66();
FuzzerInjectionPoint(75);
const v70 = f66();
FuzzerInjectionPoint(76);
function f71(a72, a73, a74) {
FuzzerInjectionPoint(77);
    const v86 = {

        __proto__: v41,

        a: a74,

        p(a76, a77) {
FuzzerInjectionPoint(81);
            return F3;
FuzzerInjectionPoint(82);
        },

        [v70]: f66,

        [v62](a79, a80) {
FuzzerInjectionPoint(85);
        },

        d: -9007199254740991n,

        [a73](a82, a83, a84) {
FuzzerInjectionPoint(88);
            v41 = a83;
FuzzerInjectionPoint(89);
            const v85 = !v45;
FuzzerInjectionPoint(90);
            a72.__proto__ = v62;
FuzzerInjectionPoint(91);
            v85[2] = a73;
FuzzerInjectionPoint(92);
            return v62;
FuzzerInjectionPoint(93);
        },

        f: a73,

    };
FuzzerInjectionPoint(96);
    return v86;
FuzzerInjectionPoint(97);
}
FuzzerInjectionPoint(98);
f71(v41, v45, -9007199254740991n);
FuzzerInjectionPoint(99);
f71(v45, v41, -9007199254740991n);
FuzzerInjectionPoint(100);
f71(v28, v41, -64833n);
FuzzerInjectionPoint(101);
class C91 extends Uint16Array {

}
FuzzerInjectionPoint(103);
function f92() {
FuzzerInjectionPoint(104);
    for (let v93 = 0; v93 < 5; v93++) {
FuzzerInjectionPoint(105);
        const v95 = !v93;
FuzzerInjectionPoint(106);
        Object.defineProperty(Math, 610872470, { configurable: true, enumerable: true, value: C91 });
FuzzerInjectionPoint(107);
        const v96 = Math.ceil(v95);
FuzzerInjectionPoint(108);
        try { BigUint64Array(v93, v96); } catch (e) {}
FuzzerInjectionPoint(109);
    }
FuzzerInjectionPoint(110);
    return f92;
FuzzerInjectionPoint(111);
}
FuzzerInjectionPoint(112);
f92();
FuzzerInjectionPoint(113);
const v100 = [1000.0,-0.0,-0.7734644733900851,-3.612648752089955,956.2230438660492,126416.39442845131,0.0,-1.762243810940576e+308,7.539464674389574,294206.4082624214];
FuzzerInjectionPoint(114);
function F101(a103, a104, a105) {
FuzzerInjectionPoint(115);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(116);
    Object.defineProperty(this, "a", { writable: true, configurable: true, value: v100 });
FuzzerInjectionPoint(117);
}
FuzzerInjectionPoint(118);
const v106 = new F101(F101, v100, v100);
FuzzerInjectionPoint(119);
const v110 = {

    ["4"](a109) {
FuzzerInjectionPoint(121);
    },

};
FuzzerInjectionPoint(123);
v110.f = F3;
FuzzerInjectionPoint(124);
v110.f = v110;
FuzzerInjectionPoint(125);
d8.serializer.serialize(v106);