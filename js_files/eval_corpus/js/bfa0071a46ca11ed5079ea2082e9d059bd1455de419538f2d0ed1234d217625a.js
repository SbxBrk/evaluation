
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(311);
FuzzerInjectionPoint(2);
-64;
FuzzerInjectionPoint(3);
new Uint32Array(64);
FuzzerInjectionPoint(4);
5 >>> 5;
FuzzerInjectionPoint(5);
new Uint32Array(5);
FuzzerInjectionPoint(6);
const v14 = [0.2825680917700547,-1.210148437943811e+307,-252.09357890031845,-354.6842633864775,-6.471775047075581,1000000000.0,124.50575805801645];
FuzzerInjectionPoint(7);
const v15 = [1.2300815584090614e+308,1000.0,-626643.6471587877,364.896125173894,1e-15,6.403865787958444e+307,0.3321949072620831,2.0,-1e-15,-958207.8705468191];
FuzzerInjectionPoint(8);
const v16 = [NaN,1.7270552013428734e+308,Infinity];
FuzzerInjectionPoint(9);
try { v16.filter("bigint"); } catch (e) {}
FuzzerInjectionPoint(10);
~-9223372036854775807;
FuzzerInjectionPoint(11);
const v22 = -9223372036854775807 / -9223372036854775807;
FuzzerInjectionPoint(12);
v22 ^ v22;
FuzzerInjectionPoint(13);
try { v22(v22, v16); } catch (e) {}
FuzzerInjectionPoint(14);
const v26 = Reflect?.apply;
FuzzerInjectionPoint(15);
try { new v26(v14, Reflect, "bigint"); } catch (e) {}
FuzzerInjectionPoint(16);
Reflect.construct(Uint32Array, [v14,268435456], Uint32Array)[3];
FuzzerInjectionPoint(17);
new Uint32Array(v16);
FuzzerInjectionPoint(18);
function f32() {
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
let v33;
FuzzerInjectionPoint(21);
try { v33 = f32(); } catch (e) {}
FuzzerInjectionPoint(22);
v33 ?? v33;
FuzzerInjectionPoint(23);
const v36 = Array?.of;
FuzzerInjectionPoint(24);
v36.name;
FuzzerInjectionPoint(25);
const v38 = /(?:a+)?/mdvsgy;
FuzzerInjectionPoint(26);
v38.dotAll = v38;
FuzzerInjectionPoint(27);
/P(?!\1(a\1)\1)\1a\Da[bc]d/vsgiy.flags;
FuzzerInjectionPoint(28);
const v41 = /(?:a+){0,0}/musg;
FuzzerInjectionPoint(29);
const v42 = delete Array?.prototype;
FuzzerInjectionPoint(30);
v42 || v42;
FuzzerInjectionPoint(31);
let [,v44,v45,...v46] = v15;
FuzzerInjectionPoint(32);
v44--;
FuzzerInjectionPoint(33);
try { v46.push(v41); } catch (e) {}
FuzzerInjectionPoint(34);
let v49;
FuzzerInjectionPoint(35);
try { v49 = new v36(); } catch (e) {}
FuzzerInjectionPoint(36);
v49 ?? v49;
FuzzerInjectionPoint(37);
const v51 = Array();
FuzzerInjectionPoint(38);
try { v51.findLast("getUTCMilliseconds"); } catch (e) {}
FuzzerInjectionPoint(39);
const v55 = new Uint32Array();
FuzzerInjectionPoint(40);
let v56;
FuzzerInjectionPoint(41);
try { v56 = v55.entries(); } catch (e) {}
FuzzerInjectionPoint(42);
v55[85] |= 65535;
FuzzerInjectionPoint(43);
const v58 = Date?.constructor;
FuzzerInjectionPoint(44);
let v59;
FuzzerInjectionPoint(45);
try { v59 = new v58(v2); } catch (e) {}
FuzzerInjectionPoint(46);
v59.e = v59;
FuzzerInjectionPoint(47);
const v60 = Date();
FuzzerInjectionPoint(48);
const v61 = v60?.split;
FuzzerInjectionPoint(49);
try { new v61(v14, v16); } catch (e) {}
FuzzerInjectionPoint(50);
new Int32Array(127);
FuzzerInjectionPoint(51);
const v68 = {

    [Symbol]() {
FuzzerInjectionPoint(53);
    },

};
FuzzerInjectionPoint(55);
v68.e = v68;
FuzzerInjectionPoint(56);
const v69 = { c: "bigint", [v56]: v46 };
FuzzerInjectionPoint(57);
try {
FuzzerInjectionPoint(58);
    Symbol("bigint");
FuzzerInjectionPoint(59);
} catch(e71) {
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
let v72;
FuzzerInjectionPoint(62);
try { v72 = v60.setTime(Date); } catch (e) {}
FuzzerInjectionPoint(63);
[2147483648,20992,-4,63831,-1948255109,6934];
FuzzerInjectionPoint(64);
[-6285,1811915728,-1895860551,6,-866557017,512,-520252740,409601741,-2147483647,-278426485];
FuzzerInjectionPoint(65);
[-6,-1078734620,52795,16,-4294967296,255,65536];
FuzzerInjectionPoint(66);
function f76() {
FuzzerInjectionPoint(67);
}
FuzzerInjectionPoint(68);
f76.name;
FuzzerInjectionPoint(69);
let v78 = f76.length;
FuzzerInjectionPoint(70);
const v79 = v78--;
FuzzerInjectionPoint(71);
/\P{Decimal_Number}/mdvy;
FuzzerInjectionPoint(72);
const v81 = /Ga$abc+/vgy;
FuzzerInjectionPoint(73);
v81.dotAll = v81;
FuzzerInjectionPoint(74);
!v56.unicodeSets;
FuzzerInjectionPoint(75);
/a?(ab|cde)\x014Ky4/mui;
FuzzerInjectionPoint(76);
const v86 = 9007199254740992n >= v72;
FuzzerInjectionPoint(77);
v86 || v86;
FuzzerInjectionPoint(78);
const v90 = new Uint32Array(3127);
FuzzerInjectionPoint(79);
v90[121] = v90;
FuzzerInjectionPoint(80);
2455 >>> 2455;
FuzzerInjectionPoint(81);
BigInt64Array.BYTES_PER_ELEMENT = BigInt64Array;
FuzzerInjectionPoint(82);
new BigInt64Array(2455);
FuzzerInjectionPoint(83);
function f95(a96, a97, a98, a99) {
FuzzerInjectionPoint(84);
    const v100 = {};
FuzzerInjectionPoint(85);
}
FuzzerInjectionPoint(86);
try { f95(v55, v55, v79, 2147483647); } catch (e) {}
FuzzerInjectionPoint(87);
512n != 512n;
FuzzerInjectionPoint(88);
const v104 = 512n * 512n;
FuzzerInjectionPoint(89);
v104 - v104;
FuzzerInjectionPoint(90);
try { ("valueOf").fontcolor(v79); } catch (e) {}
FuzzerInjectionPoint(91);
try { ("valueOf").padEnd(v59); } catch (e) {}