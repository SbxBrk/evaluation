
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.f = 54768;
FuzzerInjectionPoint(4);
    this.c = 54768;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v3 = new F0();
FuzzerInjectionPoint(7);
const v4 = new F0();
FuzzerInjectionPoint(8);
const v5 = new F0();
FuzzerInjectionPoint(9);
class C6 extends F0 {

    static {
FuzzerInjectionPoint(11);
        const t10 = {};
FuzzerInjectionPoint(12);
        t10.a = this;
FuzzerInjectionPoint(13);
        const v9 = {};
FuzzerInjectionPoint(14);
        v9.a = this;
FuzzerInjectionPoint(15);
        v9.e = F0;
FuzzerInjectionPoint(16);
        const v10 = {};
FuzzerInjectionPoint(17);
        v10.a = this;
FuzzerInjectionPoint(18);
        v10.e = F0;
FuzzerInjectionPoint(19);
        v10.b = F0;
FuzzerInjectionPoint(20);
        const v11 = {};
FuzzerInjectionPoint(21);
        v11.a = this;
FuzzerInjectionPoint(22);
        v11.e = F0;
FuzzerInjectionPoint(23);
        v11.b = this;
FuzzerInjectionPoint(24);
    }

}
FuzzerInjectionPoint(26);
new C6();
FuzzerInjectionPoint(27);
const v13 = new C6();
FuzzerInjectionPoint(28);
class C14 extends F0 {

    c = v3;

    static #c = C6;

    1073741823;

    static toString(a16, a17) {
FuzzerInjectionPoint(33);
        delete a17[256];
FuzzerInjectionPoint(34);
        try { v5.o(); } catch (e) {}
FuzzerInjectionPoint(35);
        return v13;
FuzzerInjectionPoint(36);
    }

    static #d = v4;

    h;

    static a = v13;

}
FuzzerInjectionPoint(41);
new C14();
FuzzerInjectionPoint(42);
new C14();
FuzzerInjectionPoint(43);
new C14();
FuzzerInjectionPoint(44);
function F23() {
FuzzerInjectionPoint(45);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(46);
    this.g = -33950;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
new F23();
FuzzerInjectionPoint(49);
new F23();
FuzzerInjectionPoint(50);
F23.g;
FuzzerInjectionPoint(51);
4096 & 4096;
FuzzerInjectionPoint(52);
const v33 = [-9007199254740990,2011,-43565,62615,2];
FuzzerInjectionPoint(53);
const v34 = [1024];
FuzzerInjectionPoint(54);
function f35(a36, a37) {
FuzzerInjectionPoint(55);
    return 4096;
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
try { f35(v33, -9223372036854775808); } catch (e) {}
FuzzerInjectionPoint(58);
Object.defineProperty(v34, "toString", { writable: true, enumerable: true, value: f35 });
FuzzerInjectionPoint(59);
const v39 = [9007199254740991];
FuzzerInjectionPoint(60);
-39962 & -39962;
FuzzerInjectionPoint(61);
function f44() {
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
class C45 extends f44 {

}
FuzzerInjectionPoint(65);
try { new C45(); } catch (e) {}
FuzzerInjectionPoint(66);
try { ("Mu").blink(); } catch (e) {}
FuzzerInjectionPoint(67);
function f49() {
FuzzerInjectionPoint(68);
    const v50 = {};
FuzzerInjectionPoint(69);
    v50.b = v50;
FuzzerInjectionPoint(70);
    return v50;
FuzzerInjectionPoint(71);
}
FuzzerInjectionPoint(72);
let v51 = f49();
FuzzerInjectionPoint(73);
const v52 = v51?.b;
FuzzerInjectionPoint(74);
v52.valueOf = f49;
FuzzerInjectionPoint(75);
let v53;
FuzzerInjectionPoint(76);
try { v53 = new v52(); } catch (e) {}
FuzzerInjectionPoint(77);
v53 ?? v53;
FuzzerInjectionPoint(78);
const v55 = [-865879.4747004735];
FuzzerInjectionPoint(79);
BigUint64Array.c = BigUint64Array;
FuzzerInjectionPoint(80);
function f57(a58, a59) {
FuzzerInjectionPoint(81);
    a58 ?? a58;
FuzzerInjectionPoint(82);
    const v63 = new Uint32Array(3127);
FuzzerInjectionPoint(83);
    function f64() {
FuzzerInjectionPoint(84);
        return v63;
FuzzerInjectionPoint(85);
    }
FuzzerInjectionPoint(86);
    return v39;
FuzzerInjectionPoint(87);
}
FuzzerInjectionPoint(88);
BigUint64Array.valueOf = f57;
FuzzerInjectionPoint(89);
Float32Array.BYTES_PER_ELEMENT = Float32Array;
FuzzerInjectionPoint(90);
Float32Array[2] = Float32Array;
FuzzerInjectionPoint(91);
const v66 = new Float32Array(Float32Array);
FuzzerInjectionPoint(92);
function f67() {
FuzzerInjectionPoint(93);
    -163530867 * -163530867;
FuzzerInjectionPoint(94);
    const v70 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(95);
    v70[0];
FuzzerInjectionPoint(96);
    v70.constructor = f67;
FuzzerInjectionPoint(97);
    try { v70.slice(v34, "Mu"); } catch (e) {}
FuzzerInjectionPoint(98);
    v70.at(BigUint64Array);
FuzzerInjectionPoint(99);
    for (let v74 = 0; v74 < 5; v74++) {
FuzzerInjectionPoint(100);
        const v75 = v74 * v74;
FuzzerInjectionPoint(101);
        v75 + v75;
FuzzerInjectionPoint(102);
        const v77 = v74 - v74;
FuzzerInjectionPoint(103);
        v77 - v77;
FuzzerInjectionPoint(104);
        const v79 = v70[v74];
FuzzerInjectionPoint(105);
        v79 & v79;
FuzzerInjectionPoint(106);
        -v79;
FuzzerInjectionPoint(107);
        ~(v51--);
FuzzerInjectionPoint(108);
        const v84 = [v79];
FuzzerInjectionPoint(109);
        try { v84.push(v34); } catch (e) {}
FuzzerInjectionPoint(110);
        let v86 = v84[0];
FuzzerInjectionPoint(111);
        v86++;
FuzzerInjectionPoint(112);
        v84[0];
FuzzerInjectionPoint(113);
    }
FuzzerInjectionPoint(114);
    function f90(a91) {
FuzzerInjectionPoint(115);
        a91 >>> a91;
FuzzerInjectionPoint(116);
        const v93 = a91 / a91;
FuzzerInjectionPoint(117);
        v93 >> v93;
FuzzerInjectionPoint(118);
        const v98 = {

            a: -163530867,

            ...v55,

            get f() {
FuzzerInjectionPoint(122);
            },

            set b(a97) {
FuzzerInjectionPoint(124);
                super[a97] = this;
FuzzerInjectionPoint(125);
            },

        };
FuzzerInjectionPoint(127);
        v98[0] = v98;
FuzzerInjectionPoint(128);
    }
FuzzerInjectionPoint(129);
    f90?.constructor;
FuzzerInjectionPoint(130);
    f90(-4294967295);
FuzzerInjectionPoint(131);
    Symbol.e = Symbol;
FuzzerInjectionPoint(132);
    let v102;
FuzzerInjectionPoint(133);
    try { v102 = new Symbol(); } catch (e) {}
FuzzerInjectionPoint(134);
    v102 ?? v102;
FuzzerInjectionPoint(135);
    const v104 = v102 ?? v102;
FuzzerInjectionPoint(136);
    v104 ?? v104;
FuzzerInjectionPoint(137);
    let v107;
FuzzerInjectionPoint(138);
    try { v107 = new Uint8ClampedArray(v66, Uint8ClampedArray, "Mu"); } catch (e) {}
FuzzerInjectionPoint(139);
    const v108 = v107[2];
FuzzerInjectionPoint(140);
    v108 % v108;
FuzzerInjectionPoint(141);
    1 !== 1;
FuzzerInjectionPoint(142);
    const v112 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(143);
    function f113() {
FuzzerInjectionPoint(144);
    }
FuzzerInjectionPoint(145);
    v112[Symbol.toPrimitive] = f113;
FuzzerInjectionPoint(146);
    v112[0] = v112;
FuzzerInjectionPoint(147);
}
FuzzerInjectionPoint(148);
new f67();
FuzzerInjectionPoint(149);
f67();
FuzzerInjectionPoint(150);
%OptimizeMaglevOnNextCall(f67);
FuzzerInjectionPoint(151);
f67();