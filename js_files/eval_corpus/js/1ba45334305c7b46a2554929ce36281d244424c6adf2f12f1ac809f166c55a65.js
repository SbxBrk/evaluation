
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    p(a3, a4) {
FuzzerInjectionPoint(3);
        var f = 10000;
FuzzerInjectionPoint(4);
    }

    static [10000] = 10000;

}
FuzzerInjectionPoint(7);
new C1();
FuzzerInjectionPoint(8);
function f7(a8, a9) {
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f7(C1, C1);
FuzzerInjectionPoint(11);
f7();
FuzzerInjectionPoint(12);
class C12 {

    static f;

    [C1] = f7;

}
FuzzerInjectionPoint(16);
new C12();
FuzzerInjectionPoint(17);
new C12();
FuzzerInjectionPoint(18);
new C12();
FuzzerInjectionPoint(19);
const v18 = Math.cos();
FuzzerInjectionPoint(20);
class C20 {

    g;

}
FuzzerInjectionPoint(23);
C20.b = C20;
FuzzerInjectionPoint(24);
new C20();
FuzzerInjectionPoint(25);
const v22 = {

    [C20]: v18,

    [v18]: "1073741823",

    2147483649: v18,

    a: WeakMap,

    f: v18,

    b: v18,

};
FuzzerInjectionPoint(33);
const v24 = new Int8Array();
FuzzerInjectionPoint(34);
v24.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(35);
const v28 = new Uint32Array(3127);
FuzzerInjectionPoint(36);
const v30 = new BigInt64Array();
FuzzerInjectionPoint(37);
function f31() {
FuzzerInjectionPoint(38);
    return v28;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
function f32(a33, a34, a35, a36) {
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
const v37 = f32();
FuzzerInjectionPoint(43);
const v38 = f32();
FuzzerInjectionPoint(44);
const v39 = f31();
FuzzerInjectionPoint(45);
f31().toString();
FuzzerInjectionPoint(46);
f31();
FuzzerInjectionPoint(47);
[f32,f31,...BigInt64Array] = v39;
FuzzerInjectionPoint(48);
const v43 = new Uint32Array();
FuzzerInjectionPoint(49);
v43[69] = v43;
FuzzerInjectionPoint(50);
Date.length = Date;
FuzzerInjectionPoint(51);
const v45 = new Date();
FuzzerInjectionPoint(52);
v45.getUTCHours();
FuzzerInjectionPoint(53);
new WeakMap();
FuzzerInjectionPoint(54);
[-16,331888118,52077,536870912,-2147483649,536870887,-1565868922,0,-21341,7];
FuzzerInjectionPoint(55);
[8,1000,-128,-2147483648,245275931,-14];
FuzzerInjectionPoint(56);
[-11,1024,15,3];
FuzzerInjectionPoint(57);
const v51 = [536870888,697999288,4,-16,1000,6,127];
FuzzerInjectionPoint(58);
try { v51.reduceRight(f7); } catch (e) {}
FuzzerInjectionPoint(59);
[4096,-25476,-1845216104,747368961,536870888,10,1754060307];
FuzzerInjectionPoint(60);
const v55 = { maxByteLength: 862 };
FuzzerInjectionPoint(61);
class C56 {

}
FuzzerInjectionPoint(63);
C56.prototype = C56;
FuzzerInjectionPoint(64);
for (let v57 = 0; v57 < 5; v57++) {
FuzzerInjectionPoint(65);
    ("p").small(v57, v30, v38, "p", v57);
FuzzerInjectionPoint(66);
    const v60 = "p" + v57;
FuzzerInjectionPoint(67);
    v60 == v60;
FuzzerInjectionPoint(68);
    C56[v60] = v57;
FuzzerInjectionPoint(69);
}
FuzzerInjectionPoint(70);
const v62 = [512,-2147483647,-65535,65535,7];
FuzzerInjectionPoint(71);
Date.parse();
FuzzerInjectionPoint(72);
1467691842n === 1467691842n;
FuzzerInjectionPoint(73);
function f66(a67, a68, a69) {
FuzzerInjectionPoint(74);
    return v51;
FuzzerInjectionPoint(75);
}
FuzzerInjectionPoint(76);
f66.arguments = f66;
FuzzerInjectionPoint(77);
f66(WeakMap, v62, "1073741823");
FuzzerInjectionPoint(78);
const v71 = /()7/dvsgi;
FuzzerInjectionPoint(79);
v71.h = v71;
FuzzerInjectionPoint(80);
[65537,5115,2147483647,64,-256,-9223372036854775807,-268435456,0];
FuzzerInjectionPoint(81);
4294967295n ^ 4294967295n;
FuzzerInjectionPoint(82);
([536870912,1979792005,-1024]).concat(v37);
FuzzerInjectionPoint(83);
const v78 = [43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(84);
const v79 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(85);
class C80 {

    2981 = v78;

    static 9 = v79;

}
FuzzerInjectionPoint(89);
C80.name = C80;
FuzzerInjectionPoint(90);
const v81 = new C80();
FuzzerInjectionPoint(91);
let v82 = 0;
FuzzerInjectionPoint(92);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(93);
    9 != 9;
FuzzerInjectionPoint(94);
    v82 < 9;
FuzzerInjectionPoint(95);
    try { v79.toSpliced(v81, ...v78, ...4294967295n); } catch (e) {}
FuzzerInjectionPoint(96);
    let v88 = 36;
FuzzerInjectionPoint(97);
    v88++;
FuzzerInjectionPoint(98);
    Array();
FuzzerInjectionPoint(99);
    function F91(a93, a94, a95) {
FuzzerInjectionPoint(100);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(101);
    }
FuzzerInjectionPoint(102);
    new F91();
FuzzerInjectionPoint(103);
    new F91();
FuzzerInjectionPoint(104);
    new F91();
FuzzerInjectionPoint(105);
    v82++;
FuzzerInjectionPoint(106);
}
FuzzerInjectionPoint(107);
v71[268435439] ??= -2028408876;
FuzzerInjectionPoint(108);
[-12,-54485,-646522833,-2147483649,2129450216,10278,-4294967297];
FuzzerInjectionPoint(109);
[-1742816516,-40008];
FuzzerInjectionPoint(110);
new WeakMap();
FuzzerInjectionPoint(111);
try { BigInt64Array(); } catch (e) {}
FuzzerInjectionPoint(112);
class C104 {

}
FuzzerInjectionPoint(114);
class C105 extends C104 {

}
FuzzerInjectionPoint(116);
const v106 = C105.apply;
FuzzerInjectionPoint(117);
try { v106(); } catch (e) {}