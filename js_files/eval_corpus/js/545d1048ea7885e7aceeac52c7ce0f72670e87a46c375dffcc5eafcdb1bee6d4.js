
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = {

        h: "fYthV",

        b: 2.220446049250313e-16,

        [2.220446049250313e-16]: "fYthV",

        a: 2.220446049250313e-16,

        c: 2.220446049250313e-16,

        __proto__: "fYthV",

        1499806236: "fYthV",

        ["D"]: "fYthV",

        d: 2.220446049250313e-16,

        2: "fYthV",

        g: "D",

        e: 2.220446049250313e-16,

        ["fYthV"]: "fYthV",

    };
FuzzerInjectionPoint(17);
    return v4;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v5 = f0();
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
const v7 = f0();
FuzzerInjectionPoint(22);
new Map();
FuzzerInjectionPoint(23);
const t22 = "byteOffset";
FuzzerInjectionPoint(24);
t22[9] = "byteOffset";
FuzzerInjectionPoint(25);
function F16(a18, a19) {
FuzzerInjectionPoint(26);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(27);
    a19[0];
FuzzerInjectionPoint(28);
    this.g = Map;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
new F16(v5, "X");
FuzzerInjectionPoint(31);
const v22 = new F16(v7, "X");
FuzzerInjectionPoint(32);
const v23 = v22?.__defineGetter__;
FuzzerInjectionPoint(33);
try { new v23(v7, v5); } catch (e) {}
FuzzerInjectionPoint(34);
new F16(v5, "X");
FuzzerInjectionPoint(35);
function f26() {
FuzzerInjectionPoint(36);
    const v30 = {

        __proto__: "5vs9K",

        c: -2147483649,

        ..."5vs9K",

        1: -1127918915,

        ..."5vs9K",

        h: "5vs9K",

        8: -2147483649,

        g: -1127918915,

        b: -2147483649,

        ..."5vs9K",

        e: "5vs9K",

        ..."5vs9K",

        ..."5vs9K",

        f: -1127918915,

        a: -1127918915,

        d: -2147483649,

        ..."5vs9K",

        2021284837: -1127918915,

        ..."5vs9K",

        ..."5vs9K",

    };
FuzzerInjectionPoint(58);
    return v30;

}
FuzzerInjectionPoint(60);
const v31 = f26();
FuzzerInjectionPoint(61);
v31.f = v31;
FuzzerInjectionPoint(62);
const v32 = f26();
FuzzerInjectionPoint(63);
v32.b = v32;
FuzzerInjectionPoint(64);
const v33 = f26();
FuzzerInjectionPoint(65);
v33[4] = v33;
FuzzerInjectionPoint(66);
const v34 = v33[3];
FuzzerInjectionPoint(67);
v34[0] = v34;
FuzzerInjectionPoint(68);
v33[65535] = v33;
FuzzerInjectionPoint(69);
[-7223,10000,1024,1073741824,1073741823,-621254674,1284689497];
FuzzerInjectionPoint(70);
const v36 = [3,13,-536870912,6,512,-268435456];
FuzzerInjectionPoint(71);
const v37 = v36?.keys;
FuzzerInjectionPoint(72);
try { new v37(); } catch (e) {}
FuzzerInjectionPoint(73);
v36[1];
FuzzerInjectionPoint(74);
[1073741823,1073741825,-46433,-1981471400,8,150907829,6];

1073741825 & 1073741825;
FuzzerInjectionPoint(76);
1073741825 >> 1073741825;
FuzzerInjectionPoint(77);
65536 + 65536;
FuzzerInjectionPoint(78);
~584.9551004038506;
FuzzerInjectionPoint(79);
const v49 = v33[65535];
FuzzerInjectionPoint(80);
try { v49.propertyIsEnumerable(9007199254740991); } catch (e) {}
FuzzerInjectionPoint(81);
v49.d = v49;
FuzzerInjectionPoint(82);
const v51 = /\u0060/mdvs;
FuzzerInjectionPoint(83);
/abc|defS\p{Changes_When_NFKC_Casefolded}+/dvsg;

/K/dvs;
FuzzerInjectionPoint(85);
try {

    const v54 = f26();
FuzzerInjectionPoint(87);
    v54.h = v54;
FuzzerInjectionPoint(88);
} catch(e55) {

}
FuzzerInjectionPoint(90);
new BigInt64Array(256);
FuzzerInjectionPoint(91);
try { new Float32Array(Float32Array, 105122842, 4006); } catch (e) {}
FuzzerInjectionPoint(92);
const v62 = new Float32Array(4006);
FuzzerInjectionPoint(93);
const v63 = v62?.constructor;

try { new v63(105122842, v49, 584.9551004038506); } catch (e) {}
FuzzerInjectionPoint(95);
2 < 2;
FuzzerInjectionPoint(96);
Uint16Array.length = Uint16Array;

const v68 = new Uint16Array(2);
FuzzerInjectionPoint(98);
const v69 = v68?.findLastIndex;
FuzzerInjectionPoint(99);
let v70;
FuzzerInjectionPoint(100);
try { v70 = new v69(v51); } catch (e) {}
FuzzerInjectionPoint(101);
v70 ?? v70;

new Uint8ClampedArray(3);
FuzzerInjectionPoint(103);
let v76 = -4096;

v76--;
FuzzerInjectionPoint(105);
const v78 = v76 % v76;
FuzzerInjectionPoint(106);
v78 * v78;

Uint8Array.length;
FuzzerInjectionPoint(108);
const v82 = Uint8Array.length;
FuzzerInjectionPoint(109);
v82 ^ v82;

const v84 = new Uint8Array(4096);
FuzzerInjectionPoint(111);
v84.valueOf = f26;

55 / 55;
FuzzerInjectionPoint(113);
const v87 = 55 >> 55;
FuzzerInjectionPoint(114);
v87 * v87;
FuzzerInjectionPoint(115);
const v89 = v87 - v87;
FuzzerInjectionPoint(116);
v89 >> v89;

const v92 = new Float64Array(55);
FuzzerInjectionPoint(118);
const v93 = v92?.findLastIndex;
FuzzerInjectionPoint(119);
let v94;
FuzzerInjectionPoint(120);
try { v94 = new v93(Uint8Array); } catch (e) {}
FuzzerInjectionPoint(121);
v94 ?? v94;
FuzzerInjectionPoint(122);
const v96 = v94 ?? v94;
FuzzerInjectionPoint(123);
v96 ?? v96;

function f98(a99, a100, a101, a102) {

    a102++;
FuzzerInjectionPoint(126);
    a99 % a99;
FuzzerInjectionPoint(127);
    -a101;
FuzzerInjectionPoint(128);
    a102 & a102;
FuzzerInjectionPoint(129);
    -(a101--);
FuzzerInjectionPoint(130);
    return v87;
FuzzerInjectionPoint(131);
}
FuzzerInjectionPoint(132);
try { f98("byteOffset", "byteOffset", "X", "byteOffset"); } catch (e) {}

"maxByteLength" == "maxByteLength";

("maxByteLength").lastIndexOf(v94);