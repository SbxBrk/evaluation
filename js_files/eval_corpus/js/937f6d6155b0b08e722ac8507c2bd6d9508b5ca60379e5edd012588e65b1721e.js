
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint16Array();
FuzzerInjectionPoint(2);
new Int8Array();
FuzzerInjectionPoint(3);
new Int32Array();
FuzzerInjectionPoint(4);
new Int16Array();
FuzzerInjectionPoint(5);
new BigInt64Array();
FuzzerInjectionPoint(6);
class C11 {

}
FuzzerInjectionPoint(8);
class C12 extends C11 {

}
FuzzerInjectionPoint(10);
const v13 = { c: C12, ["268435456"]: C11 };
FuzzerInjectionPoint(11);
class C17 {

    g;

}
FuzzerInjectionPoint(14);
C17.b = C17;
FuzzerInjectionPoint(15);
const v18 = {

    [C17]: Math,

    [Math]: "1073741823",

    2147483649: Math,

    a: WeakMap,

    f: Math,

    b: Math,

};
FuzzerInjectionPoint(23);
const v19 = new Int8Array();
FuzzerInjectionPoint(24);
v19.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(25);
const v23 = new Uint32Array(3127);
FuzzerInjectionPoint(26);
new BigInt64Array();
FuzzerInjectionPoint(27);
function f25() {
FuzzerInjectionPoint(28);
    return v23;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
function f26(a27, a28, a29, a30) {
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f26();
FuzzerInjectionPoint(33);
f26();
FuzzerInjectionPoint(34);
const v33 = f25();
FuzzerInjectionPoint(35);
f25().toString();
FuzzerInjectionPoint(36);
f25();
FuzzerInjectionPoint(37);
[f26,f25,...BigInt64Array] = v33;
FuzzerInjectionPoint(38);
const v37 = new Uint32Array();
FuzzerInjectionPoint(39);
v37[69] = v37;
FuzzerInjectionPoint(40);
Date.length = Date;
FuzzerInjectionPoint(41);
const v39 = new Date();
FuzzerInjectionPoint(42);
v39.getUTCHours();
FuzzerInjectionPoint(43);
new WeakMap();
FuzzerInjectionPoint(44);
[-16,331888118,52077,536870912,-2147483649,536870887,-1565868922,0,-21341,7];
FuzzerInjectionPoint(45);
[8,1000,-128,-2147483648,245275931,-14];
FuzzerInjectionPoint(46);
[-11,1024,15,3];
FuzzerInjectionPoint(47);
const v45 = [536870888,697999288,4,-16,1000,6,127];
FuzzerInjectionPoint(48);
try { v45.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(49);
[4096,-25476,-1845216104,747368961,536870888,10,1754060307];
FuzzerInjectionPoint(50);
const v49 = { maxByteLength: 862 };
FuzzerInjectionPoint(51);
class C50 {

}
FuzzerInjectionPoint(53);
C50.prototype = C50;
FuzzerInjectionPoint(54);
for (let v51 = 0; v51 < 5; v51++) {
FuzzerInjectionPoint(55);
    ("p").small();
FuzzerInjectionPoint(56);
    const v54 = "p" + v51;
FuzzerInjectionPoint(57);
    v54 == v54;
FuzzerInjectionPoint(58);
    C50[v54] = v51;
FuzzerInjectionPoint(59);
}
FuzzerInjectionPoint(60);
[512,-2147483647,-65535,65535,7];
FuzzerInjectionPoint(61);
Date.parse(512);
FuzzerInjectionPoint(62);
1467691842n === 1467691842n;
FuzzerInjectionPoint(63);
function f61(a62, a63, a64) {
FuzzerInjectionPoint(64);
}
FuzzerInjectionPoint(65);
f61.arguments = f61;
FuzzerInjectionPoint(66);
f61();
FuzzerInjectionPoint(67);
const v66 = /()7/dvsgi;
FuzzerInjectionPoint(68);
v66.h = v66;
FuzzerInjectionPoint(69);
[65537,5115,2147483647,64,-256,-9223372036854775807,-268435456,0];
FuzzerInjectionPoint(70);
4294967295n ^ 4294967295n;
FuzzerInjectionPoint(71);
([536870912,1979792005,-1024]).concat();
FuzzerInjectionPoint(72);
const v73 = [43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(73);
const v74 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(74);
class C75 {

    2981 = v73;

    static 9 = v74;

}
FuzzerInjectionPoint(78);
C75.name = C75;
FuzzerInjectionPoint(79);
const v76 = new C75();
FuzzerInjectionPoint(80);
let v77 = 0;
FuzzerInjectionPoint(81);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(82);
    9 != 9;
FuzzerInjectionPoint(83);
    v77 < 9;
FuzzerInjectionPoint(84);
    try { v74.toSpliced(v76, ...v73, ...4294967295n); } catch (e) {}
FuzzerInjectionPoint(85);
    let v83 = 36;
FuzzerInjectionPoint(86);
    v83++;

    new Array();
FuzzerInjectionPoint(88);
    function F86(a88, a89, a90) {
FuzzerInjectionPoint(89);
        if (!new.target) { throw 'must be called with new'; }

    }
FuzzerInjectionPoint(91);
    new F86();
FuzzerInjectionPoint(92);
    new F86();
FuzzerInjectionPoint(93);
    new F86();

    v77++;
FuzzerInjectionPoint(95);
}
FuzzerInjectionPoint(96);
v66[268435439] ??= -2028408876;
FuzzerInjectionPoint(97);
[-12,-54485,-646522833,-2147483649,2129450216,10278,-4294967297];
FuzzerInjectionPoint(98);
[-1742816516,-40008];
FuzzerInjectionPoint(99);
[-12,127,-9007199254740992,1000,19700,-256,0,17757];

new WeakMap();
FuzzerInjectionPoint(101);
class C100 {

}
FuzzerInjectionPoint(103);
new C100();
FuzzerInjectionPoint(104);
class C102 {

}
FuzzerInjectionPoint(106);
class C103 extends C102 {

}
FuzzerInjectionPoint(108);
C103.apply;
FuzzerInjectionPoint(109);
const v105 = { c: C103 };
FuzzerInjectionPoint(110);
class C106 {

}
FuzzerInjectionPoint(112);
new C106();