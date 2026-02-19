
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.d = -52243;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = new F0();
FuzzerInjectionPoint(6);
const v4 = new F0();
FuzzerInjectionPoint(7);
const v5 = new F0();
FuzzerInjectionPoint(8);
class C6 {

    [F0] = v3;

    1073741825;

    get b() {
FuzzerInjectionPoint(12);
        const v8 = new F0();
FuzzerInjectionPoint(13);
        super.f = v8;
FuzzerInjectionPoint(14);
        v8 ^ F0;
FuzzerInjectionPoint(15);
        -29539 << F0;
FuzzerInjectionPoint(16);
        +this;
FuzzerInjectionPoint(17);
        constructor(constructor).Intl;
FuzzerInjectionPoint(18);
        function F18() {
FuzzerInjectionPoint(19);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        function f20() {
FuzzerInjectionPoint(22);
            return F18;
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        Math.acosh(F0);
FuzzerInjectionPoint(25);
        Math.ceil(this);
FuzzerInjectionPoint(26);
        return v3;
FuzzerInjectionPoint(27);
    }

}
FuzzerInjectionPoint(29);
C6.name = C6;
FuzzerInjectionPoint(30);
const v23 = new C6();
FuzzerInjectionPoint(31);
const v24 = new C6();
FuzzerInjectionPoint(32);
v24[1073741825];
FuzzerInjectionPoint(33);
new C6();
FuzzerInjectionPoint(34);
function f27(a28, a29) {
FuzzerInjectionPoint(35);
    a28.a = a28;
FuzzerInjectionPoint(36);
    a29.d = a29;
FuzzerInjectionPoint(37);
    const v45 = {

        c: a29,

        get h() {
FuzzerInjectionPoint(40);
            const t0 = {};
FuzzerInjectionPoint(41);
            t0.b = a28;
FuzzerInjectionPoint(42);
            const v32 = {};
FuzzerInjectionPoint(43);
            v32.b = a28;
FuzzerInjectionPoint(44);
            const v33 = {};
FuzzerInjectionPoint(45);
            return eval("");
FuzzerInjectionPoint(46);
            v32.h = v4;
FuzzerInjectionPoint(47);
            const v37 = {};
FuzzerInjectionPoint(48);
            v37.b = a28;
FuzzerInjectionPoint(49);
            v37.h = v4;
FuzzerInjectionPoint(50);
            Symbol.dispose;
FuzzerInjectionPoint(51);
            const v42 = Array(255);
FuzzerInjectionPoint(52);
            const v43 = { ...v42 };
FuzzerInjectionPoint(53);
            v37.a = a29;
FuzzerInjectionPoint(54);
            const v44 = {};
FuzzerInjectionPoint(55);
            v44.b = a28;
FuzzerInjectionPoint(56);
            v44.h = v4;
FuzzerInjectionPoint(57);
            v44.e = a29;
FuzzerInjectionPoint(58);
            return v3;
FuzzerInjectionPoint(59);
        },

    };
FuzzerInjectionPoint(61);
    return v45;
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
try { f27.bind(v5); } catch (e) {}
FuzzerInjectionPoint(64);
f27(v4, v4);
FuzzerInjectionPoint(65);
const v49 = f27(v3, v4)?.__lookupSetter__;
FuzzerInjectionPoint(66);
try { new v49(v3); } catch (e) {}
FuzzerInjectionPoint(67);
f27(v4, v4);
FuzzerInjectionPoint(68);
function f52() {
FuzzerInjectionPoint(69);
    const v53 = { 257: f52 };
FuzzerInjectionPoint(70);
    v53[257];
FuzzerInjectionPoint(71);
    const v55 = v53[257];
FuzzerInjectionPoint(72);
    const v56 = v55?.apply;
FuzzerInjectionPoint(73);
    try { new v56(v23, v24); } catch (e) {}
FuzzerInjectionPoint(74);
    v55.prototype = v55;
FuzzerInjectionPoint(75);
    return v55;
FuzzerInjectionPoint(76);
}
FuzzerInjectionPoint(77);
function f58() {
FuzzerInjectionPoint(78);
    new f52();
FuzzerInjectionPoint(79);
    const v61 = 1n <= 1n;
FuzzerInjectionPoint(80);
    class C62 {

    }
FuzzerInjectionPoint(82);
    try { C62.toString(); } catch (e) {}
FuzzerInjectionPoint(83);
    try { C62(v61); } catch (e) {}
FuzzerInjectionPoint(84);
    return v61;
FuzzerInjectionPoint(85);
}
FuzzerInjectionPoint(86);
try { new f58(); } catch (e) {}
FuzzerInjectionPoint(87);
f58();
FuzzerInjectionPoint(88);
f58();
FuzzerInjectionPoint(89);
%OptimizeMaglevOnNextCall(f58);
FuzzerInjectionPoint(90);
const v68 = f58();
FuzzerInjectionPoint(91);
v68 && v68;