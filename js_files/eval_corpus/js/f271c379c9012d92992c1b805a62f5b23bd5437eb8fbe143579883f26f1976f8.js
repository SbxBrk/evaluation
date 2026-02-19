
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float32Array();
FuzzerInjectionPoint(2);
const v5 = new Float32Array();
FuzzerInjectionPoint(3);
v5[1] = v5;
FuzzerInjectionPoint(4);
let v6 = 1000;
FuzzerInjectionPoint(5);
const v7 = v6++;
FuzzerInjectionPoint(6);
const v8 = new Float32Array();
FuzzerInjectionPoint(7);
const v9 = [127,5,-5,-268435456,65535,-1388030635,2,-4096];
FuzzerInjectionPoint(8);
const v10 = [2147483647,1074076221,-1453867915,4,13,2,64,550066037,-6,-3];
FuzzerInjectionPoint(9);
const v11 = [4294967296,-8,127,-9007199254740992,-9223372036854775807,10,-14];
FuzzerInjectionPoint(10);
const v13 = ("-9").toString();
FuzzerInjectionPoint(11);
let v14;
FuzzerInjectionPoint(12);
try { v14 = v13.substr(); } catch (e) {}
FuzzerInjectionPoint(13);
const t12 = "boolean";
FuzzerInjectionPoint(14);
t12[2] = "boolean";
FuzzerInjectionPoint(15);
const v17 = ("boolean").trimEnd();
FuzzerInjectionPoint(16);
let v18;
FuzzerInjectionPoint(17);
try { v18 = v17.split(v9); } catch (e) {}
FuzzerInjectionPoint(18);
const v19 = ["-9"];
FuzzerInjectionPoint(19);
const v20 = ["toString","toString"];
FuzzerInjectionPoint(20);
const v23 = ("p").link(v11);
FuzzerInjectionPoint(21);
const v24 = v23.replaceAll("-9", v8);
FuzzerInjectionPoint(22);
try { v24.toString(); } catch (e) {}
FuzzerInjectionPoint(23);
const v27 = -16847 | -16847;
FuzzerInjectionPoint(24);
v27 + v27;
FuzzerInjectionPoint(25);
const t23 = "m";
FuzzerInjectionPoint(26);
t23[0] = "m";
FuzzerInjectionPoint(27);
const v29 = ("toString").d;
FuzzerInjectionPoint(28);
const v30 = ("toString").length;
FuzzerInjectionPoint(29);
const v31 = %WasmArray();
FuzzerInjectionPoint(30);
let v32;
FuzzerInjectionPoint(31);
try { v32 = v18.p(v8, Uint8ClampedArray, 203, "p", v30); } catch (e) {}
FuzzerInjectionPoint(32);
v32 ?? v32;
FuzzerInjectionPoint(33);
function F34(a36, a37, a38) {
FuzzerInjectionPoint(34);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(35);
    try { a37.find(F34); } catch (e) {}
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
const v40 = new F34(v31, v8, "toString");
FuzzerInjectionPoint(38);
v40.d = v40;
FuzzerInjectionPoint(39);
const t38 = 5;
FuzzerInjectionPoint(40);
t38.h = 5;
FuzzerInjectionPoint(41);
new F34(Float32Array, v1, v23);
FuzzerInjectionPoint(42);
const v43 = 911.5391668651137 + 911.5391668651137;
FuzzerInjectionPoint(43);
function f44() {
FuzzerInjectionPoint(44);
    return v23;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
class C45 extends f44 {

}
FuzzerInjectionPoint(48);
const v46 = new C45();
FuzzerInjectionPoint(49);
const t48 = v46.constructor;
FuzzerInjectionPoint(50);
const v48 = new t48();
FuzzerInjectionPoint(51);
const t50 = v48.constructor;
FuzzerInjectionPoint(52);
const v50 = new t50();
FuzzerInjectionPoint(53);
const v51 = new C45();
FuzzerInjectionPoint(54);
const v52 = v51.constructor;
FuzzerInjectionPoint(55);
new v52(v48, v10);
FuzzerInjectionPoint(56);
const t55 = v51.constructor;
FuzzerInjectionPoint(57);
const v55 = new t55();
FuzzerInjectionPoint(58);
const t57 = v55.constructor;
FuzzerInjectionPoint(59);
new t57();
FuzzerInjectionPoint(60);
const t59 = v55.constructor;
FuzzerInjectionPoint(61);
const v59 = new t59();
FuzzerInjectionPoint(62);
const v60 = v59.__defineSetter__;
FuzzerInjectionPoint(63);
try { v60(v48, v20); } catch (e) {}
FuzzerInjectionPoint(64);
const v62 = v55.constructor;
FuzzerInjectionPoint(65);
const v63 = new v62();
FuzzerInjectionPoint(66);
const t65 = v63.constructor;
FuzzerInjectionPoint(67);
const v65 = new t65();
FuzzerInjectionPoint(68);
try { v63.n("boolean", v19); } catch (e) {}
FuzzerInjectionPoint(69);
const v67 = new C45();
FuzzerInjectionPoint(70);
const v68 = v67.constructor;
FuzzerInjectionPoint(71);
new v68("p", v68, v65, v68, v60);
FuzzerInjectionPoint(72);
const v70 = v67.constructor;
FuzzerInjectionPoint(73);
v70.arguments = v70;
FuzzerInjectionPoint(74);
const v71 = v67.constructor;
FuzzerInjectionPoint(75);
const v72 = new v71("-9", v29, v17, v19);
FuzzerInjectionPoint(76);
const t75 = v72.constructor;
FuzzerInjectionPoint(77);
new t75(v14, v50, v20);
FuzzerInjectionPoint(78);
function f75() {
FuzzerInjectionPoint(79);
    return F34;
FuzzerInjectionPoint(80);
}
FuzzerInjectionPoint(81);
class C76 {

}
FuzzerInjectionPoint(83);
const v77 = new C76();
FuzzerInjectionPoint(84);
const t83 = v77.constructor;
FuzzerInjectionPoint(85);
new t83(F34, v7);
FuzzerInjectionPoint(86);
const v80 = [v6,v6,v6,v6];
FuzzerInjectionPoint(87);
const v81 = [v48,v48];
FuzzerInjectionPoint(88);
let v82;
FuzzerInjectionPoint(89);
try { v82 = v81.some(v10); } catch (e) {}
FuzzerInjectionPoint(90);
v82 ?? v82;
FuzzerInjectionPoint(91);
const v84 = [v80];
FuzzerInjectionPoint(92);
class C85 extends f75 {

}
FuzzerInjectionPoint(94);
const v86 = new C85();
FuzzerInjectionPoint(95);
const t94 = v86.constructor;
FuzzerInjectionPoint(96);
const v88 = new t94();
FuzzerInjectionPoint(97);
let v89;
FuzzerInjectionPoint(98);
try { v89 = v86(v27, v52, v88); } catch (e) {}
FuzzerInjectionPoint(99);
const v90 = v89 ?? v89;
FuzzerInjectionPoint(100);
const v91 = v90 ?? v90;
FuzzerInjectionPoint(101);
v91 ?? v91;
FuzzerInjectionPoint(102);
const v93 = new C85();
FuzzerInjectionPoint(103);
const t102 = v93.constructor;
FuzzerInjectionPoint(104);
const v95 = new t102();
FuzzerInjectionPoint(105);
let v96;
FuzzerInjectionPoint(106);
try { v96 = v93(v62, v95, v95, v95); } catch (e) {}
FuzzerInjectionPoint(107);
const v97 = v96 ?? v96;
FuzzerInjectionPoint(108);
const v98 = v97 ?? v97;
FuzzerInjectionPoint(109);
v98 ?? v98;
FuzzerInjectionPoint(110);
const v101 = 4 >>> 4;
FuzzerInjectionPoint(111);
v101 & v101;
FuzzerInjectionPoint(112);
const v104 = Int8Array.length;
FuzzerInjectionPoint(113);
const v105 = v104 >> v104;
FuzzerInjectionPoint(114);
v105 % v105;
FuzzerInjectionPoint(115);
const v108 = new WeakSet();
FuzzerInjectionPoint(116);
const v109 = { e: v108 };
FuzzerInjectionPoint(117);
new Uint32Array(v84);
FuzzerInjectionPoint(118);
const v112 = new Uint32Array();
FuzzerInjectionPoint(119);
v112.join(v71);
FuzzerInjectionPoint(120);
const v115 = new BigInt64Array();
FuzzerInjectionPoint(121);
const v116 = v115.values();
FuzzerInjectionPoint(122);
try { v116.forEach(v29); } catch (e) {}
FuzzerInjectionPoint(123);
const t122 = Math.log2;
FuzzerInjectionPoint(124);
t122(v43);
FuzzerInjectionPoint(125);
class C121 {

}
FuzzerInjectionPoint(127);
const v122 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));