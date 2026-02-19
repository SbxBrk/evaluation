
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v1 = f0();
FuzzerInjectionPoint(4);
const v2 = f0();
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
    return v2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C4 extends f0 {

    #toString(a6) {
FuzzerInjectionPoint(10);
        C4 = f3;
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C4();
FuzzerInjectionPoint(14);
const v8 = new C4();
FuzzerInjectionPoint(15);
const v9 = new C4();
FuzzerInjectionPoint(16);
function F10(a12, a13, a14, a15) {
FuzzerInjectionPoint(17);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v16 = new F10(v9, v2, f3, v2);
FuzzerInjectionPoint(20);
new F10(f3, C4, F10, v1);
FuzzerInjectionPoint(21);
const v18 = new F10(f0, v8, v2, v16);
FuzzerInjectionPoint(22);
const v21 = Math.cos();
FuzzerInjectionPoint(23);
class C23 {

    g;

}
FuzzerInjectionPoint(26);
C23.b = C23;
FuzzerInjectionPoint(27);
new C23();
FuzzerInjectionPoint(28);
const v25 = {

    [C23]: v21,

    [v21]: "1073741823",

    2147483649: v21,

    a: WeakMap,

    f: v21,

    b: v21,

};
FuzzerInjectionPoint(36);
const v27 = new Int8Array();
FuzzerInjectionPoint(37);
const v28 = v27.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(38);
let v30 = 0;
FuzzerInjectionPoint(39);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(40);
    v30++;
FuzzerInjectionPoint(41);
    v30 < 10;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
const v35 = new Uint32Array(3127);
FuzzerInjectionPoint(44);
new BigInt64Array(v9, v21, v28);
FuzzerInjectionPoint(45);
function f38() {
FuzzerInjectionPoint(46);
    return v35;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
function f39(a40, a41, a42, a43) {
FuzzerInjectionPoint(49);
    return WeakMap;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
f39(v16, F10, v8, f3);
FuzzerInjectionPoint(52);
/MjL/mdvi;
FuzzerInjectionPoint(53);
/[x]*/mudsg;
FuzzerInjectionPoint(54);
class C47 {

}
FuzzerInjectionPoint(56);
class C48 extends C47 {

}
FuzzerInjectionPoint(58);
const v49 = new C48();
FuzzerInjectionPoint(59);
const v51 = v49 >> v49;
FuzzerInjectionPoint(60);
128 ** v51;
FuzzerInjectionPoint(61);
f39();
FuzzerInjectionPoint(62);
const v54 = f38();
FuzzerInjectionPoint(63);
f38().toString();
FuzzerInjectionPoint(64);
const v57 = f38();
FuzzerInjectionPoint(65);
new BigInt64Array(v18, 3127, v28);
FuzzerInjectionPoint(66);
new Uint32Array();
FuzzerInjectionPoint(67);
new Int16Array(v57, v51);
FuzzerInjectionPoint(68);
class C62 {

    268435440;

    static 9;

}
FuzzerInjectionPoint(72);
new C62();
FuzzerInjectionPoint(73);
new C62();
FuzzerInjectionPoint(74);
new C62();
FuzzerInjectionPoint(75);
const v67 = d8.debugger;
FuzzerInjectionPoint(76);
const v68 = v67.enable();
FuzzerInjectionPoint(77);
const v69 = v67.disable;
FuzzerInjectionPoint(78);
[f39,f38,...BigInt64Array] = v54;
FuzzerInjectionPoint(79);
const v70 = new Uint32Array(v51, f38, 3127);
FuzzerInjectionPoint(80);
v70[69] = v70;
FuzzerInjectionPoint(81);
Date.length = Date;
FuzzerInjectionPoint(82);
const v72 = new Date(v69);
FuzzerInjectionPoint(83);
v72.getUTCHours();
FuzzerInjectionPoint(84);
new WeakMap();
FuzzerInjectionPoint(85);
[-16,331888118,52077,536870912,-2147483649,536870887,-1565868922,0,-21341,7];
FuzzerInjectionPoint(86);
[8,1000,-128,-2147483648,245275931,-14];
FuzzerInjectionPoint(87);
[-11,1024,15,3];
FuzzerInjectionPoint(88);
const v78 = [536870888,697999288,4,-16,1000,6,127];
FuzzerInjectionPoint(89);
try { v78.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(90);
[4096,-25476,-1845216104,747368961,536870888,10,1754060307];
FuzzerInjectionPoint(91);
const v82 = { maxByteLength: 862 };
FuzzerInjectionPoint(92);
class C83 {

}
FuzzerInjectionPoint(94);
C83.prototype = C83;
FuzzerInjectionPoint(95);
for (let v84 = 0; v84 < 5; v84++) {
FuzzerInjectionPoint(96);
    ("p").small();
FuzzerInjectionPoint(97);
    const v87 = "p" + v84;
FuzzerInjectionPoint(98);
    v87 == v87;
FuzzerInjectionPoint(99);
    C83[v87] = v84;
FuzzerInjectionPoint(100);
}
FuzzerInjectionPoint(101);
[512,-2147483647,-65535,65535,7];
FuzzerInjectionPoint(102);
Date.parse(v68);
FuzzerInjectionPoint(103);
1467691842n === 1467691842n;
FuzzerInjectionPoint(104);
function f93(a94, a95, a96) {
FuzzerInjectionPoint(105);
    return a95;
FuzzerInjectionPoint(106);
}
FuzzerInjectionPoint(107);
f93.arguments = f93;
FuzzerInjectionPoint(108);
f93();
FuzzerInjectionPoint(109);
const v98 = /()7/dvsgi;
FuzzerInjectionPoint(110);
v98.h = v98;
FuzzerInjectionPoint(111);
([536870912,1979792005,-1024]).concat();
FuzzerInjectionPoint(112);
const v102 = [43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(113);
const v103 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(114);
class C104 {

    2981 = v102;

    static 9 = v103;

}
FuzzerInjectionPoint(118);
const v105 = new C104();
FuzzerInjectionPoint(119);
const v106 = %WasmArray();
FuzzerInjectionPoint(120);
let v107 = 0;
FuzzerInjectionPoint(121);
while (v107) {
FuzzerInjectionPoint(122);
    let v108;
FuzzerInjectionPoint(123);
    try { v108 = v103.toSpliced(v105, ...v102, ...4294967295n, v106); } catch (e) {}
FuzzerInjectionPoint(124);
    new Array(36);
FuzzerInjectionPoint(125);
    function F112(a114, a115, a116) {
FuzzerInjectionPoint(126);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(127);
        this.c = v108;
FuzzerInjectionPoint(128);
    }
FuzzerInjectionPoint(129);
    F112(Array, v108, v103);
FuzzerInjectionPoint(130);
    v107++;
FuzzerInjectionPoint(131);
}