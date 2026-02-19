
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    return 23134;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F4() {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    this.f = this;
FuzzerInjectionPoint(7);
    this.f = 54768;
FuzzerInjectionPoint(8);
    this.c = 54768;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F4();
FuzzerInjectionPoint(11);
const v8 = new F4();
FuzzerInjectionPoint(12);
const v9 = new F4();
FuzzerInjectionPoint(13);
class C10 extends F4 {

    static {
FuzzerInjectionPoint(15);
        const t14 = {};
FuzzerInjectionPoint(16);
        t14.a = this;
FuzzerInjectionPoint(17);
        const v13 = {};
FuzzerInjectionPoint(18);
        v13.a = this;
FuzzerInjectionPoint(19);
        v13.e = F4;
FuzzerInjectionPoint(20);
        const v14 = {};
FuzzerInjectionPoint(21);
        v14.a = v14;
FuzzerInjectionPoint(22);
        v14.a = this;
FuzzerInjectionPoint(23);
        v14.e = F4;
FuzzerInjectionPoint(24);
        v14.b = F4;
FuzzerInjectionPoint(25);
        const v15 = {};
FuzzerInjectionPoint(26);
        v15.a = this;
FuzzerInjectionPoint(27);
        v15.e = F4;
FuzzerInjectionPoint(28);
        v15.b = this;
FuzzerInjectionPoint(29);
    }

}
FuzzerInjectionPoint(31);
new C10();
FuzzerInjectionPoint(32);
const v17 = new C10();
FuzzerInjectionPoint(33);
new C10();
FuzzerInjectionPoint(34);
class C19 extends F4 {

    static toString(a21, a22) {
FuzzerInjectionPoint(36);
        delete a22[256];
FuzzerInjectionPoint(37);
        try { v9.o(); } catch (e) {}
FuzzerInjectionPoint(38);
        return v17;
FuzzerInjectionPoint(39);
    }

    static #d = v8;

    h;

    static a = v17;

}
FuzzerInjectionPoint(44);
new C19();
FuzzerInjectionPoint(45);
function F26() {
FuzzerInjectionPoint(46);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
const v28 = new F26();
FuzzerInjectionPoint(49);
const v29 = v28.size;
FuzzerInjectionPoint(50);
let v31 = [1024];
FuzzerInjectionPoint(51);
function f32(a33, a34) {
FuzzerInjectionPoint(52);
    function f36(a37, a38) {
FuzzerInjectionPoint(53);
        return F4;
FuzzerInjectionPoint(54);
    }
FuzzerInjectionPoint(55);
    BigUint64Array.valueOf = f36;
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
const v39 = [9007199254740991];
FuzzerInjectionPoint(58);
-39962 & -39962;
FuzzerInjectionPoint(59);
function f43() {
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
class C44 extends f43 {

}
FuzzerInjectionPoint(63);
try { C44(); } catch (e) {}
FuzzerInjectionPoint(64);
try { ("Mu").blink(); } catch (e) {}
FuzzerInjectionPoint(65);
function f48() {
FuzzerInjectionPoint(66);
    const v49 = {};
FuzzerInjectionPoint(67);
    v49.b = v49;
FuzzerInjectionPoint(68);
    return v49;
FuzzerInjectionPoint(69);
}
FuzzerInjectionPoint(70);
const v50 = f48();
FuzzerInjectionPoint(71);
Object.defineProperty(v50, "toString", { writable: true, configurable: true, enumerable: true, value: f32 });
FuzzerInjectionPoint(72);
const v51 = v50.b;
FuzzerInjectionPoint(73);
v51.valueOf = f48;
FuzzerInjectionPoint(74);
let v52;
FuzzerInjectionPoint(75);
try { v52 = v51(); } catch (e) {}
FuzzerInjectionPoint(76);
v52 ?? v52;
FuzzerInjectionPoint(77);
const v54 = [-865879.4747004735];
FuzzerInjectionPoint(78);
BigUint64Array.c = v29;
FuzzerInjectionPoint(79);
BigUint64Array.c = BigUint64Array;
FuzzerInjectionPoint(80);
function f56(a57, a58) {
FuzzerInjectionPoint(81);
    a57 ?? a57;
FuzzerInjectionPoint(82);
    const v62 = Uint32Array();
FuzzerInjectionPoint(83);
    function f63() {
FuzzerInjectionPoint(84);
        return v62;
FuzzerInjectionPoint(85);
    }
FuzzerInjectionPoint(86);
    return v39;
FuzzerInjectionPoint(87);
}
FuzzerInjectionPoint(88);
BigUint64Array.valueOf = f56;
FuzzerInjectionPoint(89);
Float32Array.d = Float32Array;
FuzzerInjectionPoint(90);
const v65 = new Float32Array();
FuzzerInjectionPoint(91);
function f66() {
FuzzerInjectionPoint(92);
    -163530867 * -163530867;
FuzzerInjectionPoint(93);
    const v69 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(94);
    v69[0];
FuzzerInjectionPoint(95);
    v69.constructor = f66;
FuzzerInjectionPoint(96);
    try { v69.slice(v31, "Mu"); } catch (e) {}
FuzzerInjectionPoint(97);
    v69.at();
FuzzerInjectionPoint(98);
    for (let v73 = 0; v73 < 5; v73++) {
FuzzerInjectionPoint(99);
        const v74 = v73 * v73;
FuzzerInjectionPoint(100);
        v74 + v74;
FuzzerInjectionPoint(101);
        const v76 = v73 - v73;
FuzzerInjectionPoint(102);
        v76 - v76;
FuzzerInjectionPoint(103);
        const v78 = v69[v73];
FuzzerInjectionPoint(104);
        v78 & v78;
FuzzerInjectionPoint(105);
        -v78;
FuzzerInjectionPoint(106);
        const v81 = [v78];
FuzzerInjectionPoint(107);
        v81[1] = BigUint64Array;
FuzzerInjectionPoint(108);
        try { v81.push(v31); } catch (e) {}
FuzzerInjectionPoint(109);
        let v83 = v81[0];
FuzzerInjectionPoint(110);
        v83++;
FuzzerInjectionPoint(111);
        v81[0];
FuzzerInjectionPoint(112);
    }
FuzzerInjectionPoint(113);
    function f87(a88) {
FuzzerInjectionPoint(114);
        a88 >>> a88;
FuzzerInjectionPoint(115);
        const v90 = a88 / a88;
FuzzerInjectionPoint(116);
        v90 >> v90;
FuzzerInjectionPoint(117);
        const v95 = {

            a: -4294967295,

            ...v54,

            get f() {
FuzzerInjectionPoint(121);
            },

            set b(a94) {
FuzzerInjectionPoint(123);
                super[a94] = this;
FuzzerInjectionPoint(124);
            },

        };
FuzzerInjectionPoint(126);
        v95[0] = v95;
FuzzerInjectionPoint(127);
    }
FuzzerInjectionPoint(128);
    const v96 = f87?.constructor;
FuzzerInjectionPoint(129);
    try { new v96(-39962); } catch (e) {}
FuzzerInjectionPoint(130);
    f87(-4294967295);
FuzzerInjectionPoint(131);
    Symbol.e = 23134;
FuzzerInjectionPoint(132);
    Symbol.e = Symbol;
FuzzerInjectionPoint(133);
    Symbol ?? Symbol;
FuzzerInjectionPoint(134);
    const v101 = Symbol ?? Symbol;
FuzzerInjectionPoint(135);
    v101 ?? v101;
FuzzerInjectionPoint(136);
    let v104;
FuzzerInjectionPoint(137);
    try { v104 = new Uint8ClampedArray(v65, Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(138);
    const v105 = v104[2];
FuzzerInjectionPoint(139);
    v105 % v105;
FuzzerInjectionPoint(140);
    1 !== 1;
FuzzerInjectionPoint(141);
    const v109 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(142);
    function f110(a111, a112) {
FuzzerInjectionPoint(143);
        function F113() {
FuzzerInjectionPoint(144);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(145);
        }
FuzzerInjectionPoint(146);
    }
FuzzerInjectionPoint(147);
    Symbol.toPrimitive;
FuzzerInjectionPoint(148);
    function f117() {
FuzzerInjectionPoint(149);
        let v118 = -15;
FuzzerInjectionPoint(150);
        v118++;
FuzzerInjectionPoint(151);
        return 128;
FuzzerInjectionPoint(152);
    }
FuzzerInjectionPoint(153);
    v109[Symbol.toPrimitive] = f117;
FuzzerInjectionPoint(154);
    v109[0] = v109;
FuzzerInjectionPoint(155);
}
FuzzerInjectionPoint(156);
function f122(a123) {
FuzzerInjectionPoint(157);
    v31++;
FuzzerInjectionPoint(158);
    function f125() {
FuzzerInjectionPoint(159);
    }
FuzzerInjectionPoint(160);
    return BigUint64Array;
FuzzerInjectionPoint(161);
}
FuzzerInjectionPoint(162);
f66[Symbol.species] = f122;
FuzzerInjectionPoint(163);
const v128 = new f66();
FuzzerInjectionPoint(164);
v128.g = v128;
FuzzerInjectionPoint(165);
f66();
FuzzerInjectionPoint(166);
f66 ?? f66;
FuzzerInjectionPoint(167);
%OptimizeMaglevOnNextCall(f66);
FuzzerInjectionPoint(168);
f66();
FuzzerInjectionPoint(169);
function f132() {
FuzzerInjectionPoint(170);
}
FuzzerInjectionPoint(171);
function f133() {
FuzzerInjectionPoint(172);
}
FuzzerInjectionPoint(173);
new Uint32Array();
FuzzerInjectionPoint(174);
new Float64Array();
FuzzerInjectionPoint(175);
new Float32Array();
FuzzerInjectionPoint(176);
const v149 = new Int32Array(123);
FuzzerInjectionPoint(177);
v149.set(10);