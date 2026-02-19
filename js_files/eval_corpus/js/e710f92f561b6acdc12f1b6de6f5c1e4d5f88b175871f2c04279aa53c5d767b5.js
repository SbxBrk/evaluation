
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static [-2] = "-10";

    d = "-10";

    get f() {
FuzzerInjectionPoint(5);
        const t4 = "-10";
FuzzerInjectionPoint(6);
        const v5 = delete t4[this];
FuzzerInjectionPoint(7);
        this[-4294967296] = v5;
FuzzerInjectionPoint(8);
        try { new v5(v5); } catch (e) {}
FuzzerInjectionPoint(9);
        super.e;
FuzzerInjectionPoint(10);
        return "-10";
FuzzerInjectionPoint(11);
    }

    #n(a9, a10) {
FuzzerInjectionPoint(13);
        a9.length = 10;
FuzzerInjectionPoint(14);
        const v12 = this;
FuzzerInjectionPoint(15);
        try { a10(-4294967296, 10, v12, 215708.9739938157); } catch (e) {}
FuzzerInjectionPoint(16);
        return "-10";
FuzzerInjectionPoint(17);
    }

}
FuzzerInjectionPoint(19);
const v14 = new C3();
FuzzerInjectionPoint(20);
v14.b = 215708.9739938157;
FuzzerInjectionPoint(21);
v14.b = v14;
FuzzerInjectionPoint(22);
const v15 = new C3();
FuzzerInjectionPoint(23);
v15.b = v15;
FuzzerInjectionPoint(24);
const v16 = new C3();
FuzzerInjectionPoint(25);
let v17 = -65537;
FuzzerInjectionPoint(26);
v17--;
FuzzerInjectionPoint(27);
let v19 = 151038881;
FuzzerInjectionPoint(28);
v19--;
FuzzerInjectionPoint(29);
function F22(a24, a25, a26) {
FuzzerInjectionPoint(30);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(31);
    this.g = a26;
FuzzerInjectionPoint(32);
    this.b = a24;
FuzzerInjectionPoint(33);
    this.e = a26;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
new F22(-4294967296, v15, C3);
FuzzerInjectionPoint(36);
new F22(-4294967296, v14, v14);
FuzzerInjectionPoint(37);
new F22(v19, v16, v16);
FuzzerInjectionPoint(38);
class C30 {

}
FuzzerInjectionPoint(40);
C30.constructor;
FuzzerInjectionPoint(41);
try { C30(); } catch (e) {}
FuzzerInjectionPoint(42);
const v33 = new C30();
FuzzerInjectionPoint(43);
const v34 = v33?.constructor;
FuzzerInjectionPoint(44);
function f35() {
FuzzerInjectionPoint(45);
    const v37 = 1.6630214264225822e+308 === 1.6630214264225822e+308;
FuzzerInjectionPoint(46);
    function f38(a39, a40) {
FuzzerInjectionPoint(47);
        -v37;
FuzzerInjectionPoint(48);
        return a39;
FuzzerInjectionPoint(49);
    }
FuzzerInjectionPoint(50);
    return f38(v37, 1.6630214264225822e+308);
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
v34.toString = f35;
FuzzerInjectionPoint(53);
new v34();
FuzzerInjectionPoint(54);
([65536,9007199254740991,16,15,-282546600,-536870912,356095242]).with(C30);
FuzzerInjectionPoint(55);
const v46 = [2147483649,257,1073741825,16,1919601945,127,-1069324968];
FuzzerInjectionPoint(56);
const v48 = ([-14,65535,-3,7,-9223372036854775808,255,1024,-9,-9223372036854775807,396604583])[1];
FuzzerInjectionPoint(57);
v48 & v48;
FuzzerInjectionPoint(58);
let v51;
FuzzerInjectionPoint(59);
try { v51 = Int32Array(C30, v46, C30); } catch (e) {}
FuzzerInjectionPoint(60);
v51 ?? v51;
FuzzerInjectionPoint(61);
const v53 = Int32Array[96];
FuzzerInjectionPoint(62);
v53 ?? v53;
FuzzerInjectionPoint(63);
2837 * 2837;
FuzzerInjectionPoint(64);
Uint8ClampedArray.reduce = C30;
FuzzerInjectionPoint(65);
try { Uint8ClampedArray.reduce(); } catch (e) {}
FuzzerInjectionPoint(66);
Uint8ClampedArray[2328] = Uint8ClampedArray;
FuzzerInjectionPoint(67);
function f59() {
FuzzerInjectionPoint(68);
    const v61 = { a: -4294967295 };
FuzzerInjectionPoint(69);
    const v62 = v61?.__defineSetter__;
FuzzerInjectionPoint(70);
    try { new v62(-4294967295, f59); } catch (e) {}
FuzzerInjectionPoint(71);
    let v64 = 4294967297;
FuzzerInjectionPoint(72);
    v64--;
FuzzerInjectionPoint(73);
    128 - 128;
FuzzerInjectionPoint(74);
    let v68 = "function";
FuzzerInjectionPoint(75);
    const v69 = v68.slice(v68, 128);
FuzzerInjectionPoint(76);
    try { v69.big(); } catch (e) {}
FuzzerInjectionPoint(77);
    const v71 = v69?.trimRight;
FuzzerInjectionPoint(78);
    const v72 = v71.name;
FuzzerInjectionPoint(79);
    v72[3] = v72;
FuzzerInjectionPoint(80);
    try { v71(); } catch (e) {}
FuzzerInjectionPoint(81);
    const v75 = v64 >>> v69;
FuzzerInjectionPoint(82);
    let v76;
FuzzerInjectionPoint(83);
    try { v76 = v69("xvnXh", v75, 128, "xvnXh"); } catch (e) {}
FuzzerInjectionPoint(84);
    v76 ?? v76;
FuzzerInjectionPoint(85);
    const v78 = v76 ?? v76;
FuzzerInjectionPoint(86);
    v78 ?? v78;
FuzzerInjectionPoint(87);
    const v80 = v78 ?? v78;
FuzzerInjectionPoint(88);
    v80 ?? v80;
FuzzerInjectionPoint(89);
    const v82 = v69[2];
FuzzerInjectionPoint(90);
    v82[0];
FuzzerInjectionPoint(91);
    v82 == v82;
FuzzerInjectionPoint(92);
    const t89 = "xvnXh";
FuzzerInjectionPoint(93);
    t89[17] = "xvnXh";
FuzzerInjectionPoint(94);
    const v85 = ("xvnXh").c;
FuzzerInjectionPoint(95);
    const v86 = v85 ?? v85;
FuzzerInjectionPoint(96);
    v86 ?? v86;
FuzzerInjectionPoint(97);
    const v88 = v85 ?? v85;
FuzzerInjectionPoint(98);
    v88 ?? v88;
FuzzerInjectionPoint(99);
    const v90 = v85 ?? v85;
FuzzerInjectionPoint(100);
    v90 ?? v90;
FuzzerInjectionPoint(101);
    const t99 = 128;
FuzzerInjectionPoint(102);
    t99[4] = "xvnXh";
FuzzerInjectionPoint(103);
    const v93 = ("xvnXh")[3992];
FuzzerInjectionPoint(104);
    v93 ?? v93;
FuzzerInjectionPoint(105);
    v93 ?? v93;
FuzzerInjectionPoint(106);
    const v97 = v68--;
FuzzerInjectionPoint(107);
    v97 >>> v97;
FuzzerInjectionPoint(108);
    const v99 = -v97;
FuzzerInjectionPoint(109);
    v99 ^ v99;
FuzzerInjectionPoint(110);
    v61 & v61;
FuzzerInjectionPoint(111);
    v61 - v61;
FuzzerInjectionPoint(112);
}
FuzzerInjectionPoint(113);
f59();
FuzzerInjectionPoint(114);
f59();
FuzzerInjectionPoint(115);
%OptimizeMaglevOnNextCall(f59);
FuzzerInjectionPoint(116);
f59();