
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigUint64Array();
FuzzerInjectionPoint(2);
const v3 = 465 + 465;
FuzzerInjectionPoint(3);
const v5 = new Uint32Array();
FuzzerInjectionPoint(4);
const v6 = /3O/ds;
FuzzerInjectionPoint(5);
try { v6.compile(v5); } catch (e) {}
FuzzerInjectionPoint(6);
const v8 = /[a-b-c](?:a+)+/mg;
FuzzerInjectionPoint(7);
v8.b = v8;
FuzzerInjectionPoint(8);
const v9 = v8.unicodeSets;
FuzzerInjectionPoint(9);
v9 && v9;
FuzzerInjectionPoint(10);
const v11 = /g/dsy;
FuzzerInjectionPoint(11);
try { v11.exec(v3); } catch (e) {}
FuzzerInjectionPoint(12);
const v14 = -4294967295 !== -4294967295;
FuzzerInjectionPoint(13);
v14 || v14;
FuzzerInjectionPoint(14);
class C16 {

}
FuzzerInjectionPoint(16);
try { C16.call(v1); } catch (e) {}
FuzzerInjectionPoint(17);
const v18 = new C16();
FuzzerInjectionPoint(18);
v18[123];
FuzzerInjectionPoint(19);
const v21 = Array.isArray();
FuzzerInjectionPoint(20);
const v22 = v21 || v21;
FuzzerInjectionPoint(21);
const v23 = Array(v3);
FuzzerInjectionPoint(22);
const v24 = v23.at(v3);
FuzzerInjectionPoint(23);
const v25 = v24 ?? v24;
FuzzerInjectionPoint(24);
const v26 = v25 ?? v25;
FuzzerInjectionPoint(25);
let v28;
FuzzerInjectionPoint(26);
try { v28 = ("e").small(); } catch (e) {}
FuzzerInjectionPoint(27);
const v29 = v28.split;
FuzzerInjectionPoint(28);
let v30;
FuzzerInjectionPoint(29);
try { v30 = v29(); } catch (e) {}
FuzzerInjectionPoint(30);
v30 ?? v30;
FuzzerInjectionPoint(31);
const v32 = [v18];
FuzzerInjectionPoint(32);
try { v32.copyWithin(); } catch (e) {}
FuzzerInjectionPoint(33);
const t32 = /()7/dvsgi;
FuzzerInjectionPoint(34);
t32[268435439] ??= -2028408876;
FuzzerInjectionPoint(35);
let v36 = -9223372036854775807;
FuzzerInjectionPoint(36);
v36--;
FuzzerInjectionPoint(37);
const v40 = -2147483648 + -2147483648;
FuzzerInjectionPoint(38);
v40 - v40;
FuzzerInjectionPoint(39);
class C42 {

    static {
FuzzerInjectionPoint(41);
        try {
FuzzerInjectionPoint(42);
        const t0 = 1000;
FuzzerInjectionPoint(43);
        t0(1000, this, -2147483648, 1000, v36);
FuzzerInjectionPoint(44);
        } catch (e) {}
FuzzerInjectionPoint(45);
    }

}
FuzzerInjectionPoint(47);
C42.bind(v22);
FuzzerInjectionPoint(48);
const v46 = new C42();
FuzzerInjectionPoint(49);
const v47 = [v26,v26,v26];
FuzzerInjectionPoint(50);
let v48;
FuzzerInjectionPoint(51);
try { v48 = v47.filter(v23); } catch (e) {}
FuzzerInjectionPoint(52);
const v50 = ("b").codePointAt();
FuzzerInjectionPoint(53);
const v51 = v50 ?? v50;
FuzzerInjectionPoint(54);
class C52 {

}
FuzzerInjectionPoint(56);
const v53 = new C52();
FuzzerInjectionPoint(57);
const v54 = new C52();
FuzzerInjectionPoint(58);
const v55 = v54.constructor;
FuzzerInjectionPoint(59);
let v56;
FuzzerInjectionPoint(60);
try { v56 = v55.bind(); } catch (e) {}
FuzzerInjectionPoint(61);
const v57 = v56.apply;
FuzzerInjectionPoint(62);
try { v57(v46); } catch (e) {}
FuzzerInjectionPoint(63);
const v59 = new C52();
FuzzerInjectionPoint(64);
const t63 = v59.constructor;
FuzzerInjectionPoint(65);
const v61 = new t63();
FuzzerInjectionPoint(66);
const v62 = v61.__defineSetter__;
FuzzerInjectionPoint(67);
try { v62(); } catch (e) {}
FuzzerInjectionPoint(68);
const v64 = v61.constructor;
FuzzerInjectionPoint(69);
const v65 = new v64(v32, v64, v51, "b");
FuzzerInjectionPoint(70);
const v66 = v65.__defineSetter__;
FuzzerInjectionPoint(71);
try { v66(v48); } catch (e) {}
FuzzerInjectionPoint(72);
class C68 extends C52 {

}
FuzzerInjectionPoint(74);
const v69 = new C68();
FuzzerInjectionPoint(75);
const v70 = v69.constructor;
FuzzerInjectionPoint(76);
const v71 = new v70();
FuzzerInjectionPoint(77);
const t76 = v71.constructor;
FuzzerInjectionPoint(78);
new t76();
FuzzerInjectionPoint(79);
const t78 = v69.constructor;
FuzzerInjectionPoint(80);
const v75 = new t78();
FuzzerInjectionPoint(81);
const t80 = v75.constructor;
FuzzerInjectionPoint(82);
const v77 = new t80("b");
FuzzerInjectionPoint(83);
const v78 = v77.constructor;
FuzzerInjectionPoint(84);
new v78(v29, v78);
FuzzerInjectionPoint(85);
const v80 = new C68();
FuzzerInjectionPoint(86);
const t85 = v80.constructor;
FuzzerInjectionPoint(87);
const v82 = new t85();
FuzzerInjectionPoint(88);
const t87 = v82.constructor;
FuzzerInjectionPoint(89);
new t87();
FuzzerInjectionPoint(90);
const v85 = new C68();
FuzzerInjectionPoint(91);
const t90 = v85.constructor;
FuzzerInjectionPoint(92);
const v87 = new t90();
FuzzerInjectionPoint(93);
const v88 = v87.constructor;
FuzzerInjectionPoint(94);
new v88(v88, C16);
FuzzerInjectionPoint(95);
const t94 = v87.constructor;
FuzzerInjectionPoint(96);
const v91 = new t94();
FuzzerInjectionPoint(97);
const t96 = v91.constructor;
FuzzerInjectionPoint(98);
const v93 = new t96();
FuzzerInjectionPoint(99);
const v94 = new C68();
FuzzerInjectionPoint(100);
const t99 = v94.constructor;
FuzzerInjectionPoint(101);
new t99();
FuzzerInjectionPoint(102);
const v98 = new Float32Array();
FuzzerInjectionPoint(103);
v98.toReversed();
FuzzerInjectionPoint(104);
class C100 {

}
FuzzerInjectionPoint(106);
function f101(a102, a103) {
FuzzerInjectionPoint(107);
}
FuzzerInjectionPoint(108);
const t107 = f101.bind();
FuzzerInjectionPoint(109);
const v105 = new t107(v18, v70, Uint32Array);
FuzzerInjectionPoint(110);
const t109 = v105.constructor;
FuzzerInjectionPoint(111);
t109();
FuzzerInjectionPoint(112);
const v108 = f101(v93, C42);
FuzzerInjectionPoint(113);
const v109 = f101(v57, v21);
FuzzerInjectionPoint(114);
try { v109.expm1(v109, v54, v108); } catch (e) {}
FuzzerInjectionPoint(115);
const v111 = [-1000000.0,1.0,-683984.3733051163,-1000000000000.0,-4.0,-1000000000000.0];
FuzzerInjectionPoint(116);
let v112;
FuzzerInjectionPoint(117);
try { v112 = v111.flat(v50); } catch (e) {}
FuzzerInjectionPoint(118);
let v113 = v112[3];
FuzzerInjectionPoint(119);
v113--;
FuzzerInjectionPoint(120);
const v115 = [171260.72483048798,-1.0,1.5757540821742578e+308,-6.9440018870925595,0.5644057724267428,6.928324867534705,0.7740005607149084,-1000000000000.0,-1.7976931348623157e+308,4.0];
FuzzerInjectionPoint(121);
let v116;
FuzzerInjectionPoint(122);
try { v116 = v115.keys(); } catch (e) {}
FuzzerInjectionPoint(123);
try { v116.drop(v53); } catch (e) {}