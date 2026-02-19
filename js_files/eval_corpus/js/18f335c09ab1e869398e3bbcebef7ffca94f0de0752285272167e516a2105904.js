
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
new C1(NaN);
FuzzerInjectionPoint(4);
class C7 {

    123;

}
FuzzerInjectionPoint(7);
C7.b = C7;
FuzzerInjectionPoint(8);
const v8 = {

    [C7]: -8.667501055480269,

    [-8.667501055480269]: "1073741823",

    2147483649: -8.667501055480269,

    a: WeakMap,

    f: -8.667501055480269,

    b: -8.667501055480269,

};
FuzzerInjectionPoint(16);
const v10 = new Int8Array();
FuzzerInjectionPoint(17);
v10.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(18);
const v14 = new Uint32Array(3127);
FuzzerInjectionPoint(19);
function f17() {
FuzzerInjectionPoint(20);
    return v14;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
function f18(a19, a20, a21, a22) {
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f18(2455, 3127, BigInt64Array);
FuzzerInjectionPoint(25);
f18();
FuzzerInjectionPoint(26);
const v25 = f17();
FuzzerInjectionPoint(27);
f17().toString();
FuzzerInjectionPoint(28);
f17();
FuzzerInjectionPoint(29);
[f18,f17,...BigInt64Array] = v25;
FuzzerInjectionPoint(30);
const v29 = new Uint32Array();
FuzzerInjectionPoint(31);
v29[69] = v29;
FuzzerInjectionPoint(32);
Date.length = Date;
FuzzerInjectionPoint(33);
const v31 = new Date();
FuzzerInjectionPoint(34);
v31.getUTCHours();
FuzzerInjectionPoint(35);
new WeakMap();
FuzzerInjectionPoint(36);
[-16,331888118,52077,536870912,-2147483649,536870887,-1565868922,0,-21341,7];
FuzzerInjectionPoint(37);
[8,1000,-128,-2147483648,245275931,-14];
FuzzerInjectionPoint(38);
[-11,1024,15,3];
FuzzerInjectionPoint(39);
const v37 = [536870888,697999288,4,-16,1000,6,127];
FuzzerInjectionPoint(40);
try { v37.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(41);
[4096,-25476,-1845216104,747368961,536870888,10,1754060307];
FuzzerInjectionPoint(42);
const v41 = { maxByteLength: 862 };
FuzzerInjectionPoint(43);
class C42 {

}
FuzzerInjectionPoint(45);
C42.prototype = C42;
FuzzerInjectionPoint(46);
for (let v43 = 0; v43 < 5; v43++) {
FuzzerInjectionPoint(47);
    ("p").small();
FuzzerInjectionPoint(48);
    const v46 = "p" + v43;
FuzzerInjectionPoint(49);
    v46 == v46;
FuzzerInjectionPoint(50);
    C42[v46] = v43;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
[512,-2147483647,-65535,65535,7];
FuzzerInjectionPoint(53);
Date.parse();
FuzzerInjectionPoint(54);
1467691842n === 1467691842n;
FuzzerInjectionPoint(55);
function f52(a53, a54, a55) {
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
f52.arguments = f52;
FuzzerInjectionPoint(58);
f52();
FuzzerInjectionPoint(59);
const v57 = /()7/dvsgi;
FuzzerInjectionPoint(60);
v57.h = v57;
FuzzerInjectionPoint(61);
[65537,5115,2147483647,64,-256,-9223372036854775807,-268435456,0];
FuzzerInjectionPoint(62);
4294967295n ^ 4294967295n;
FuzzerInjectionPoint(63);
([536870912,1979792005,-1024]).concat();
FuzzerInjectionPoint(64);
const v64 = [43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(65);
const v65 = [-58284,14,-1073741824,7947,-1,255];

class C66 {

    2981 = v64;

    static 9 = v65;

}

C66.name = C66;
FuzzerInjectionPoint(71);
const v67 = new C66();

let v68 = 0;
FuzzerInjectionPoint(73);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(74);
    9 != 9;
FuzzerInjectionPoint(75);
    v68 < 9;
FuzzerInjectionPoint(76);
    try { v65.toSpliced(v67, v64, 4294967295n); } catch (e) {}

    let v74 = 36;
FuzzerInjectionPoint(78);
    v74++;
FuzzerInjectionPoint(79);
    Array();
FuzzerInjectionPoint(80);
    function F77(a79, a80, a81) {
FuzzerInjectionPoint(81);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(82);
    }
FuzzerInjectionPoint(83);
    new F77();
FuzzerInjectionPoint(84);
    new F77();
FuzzerInjectionPoint(85);
    new F77();
FuzzerInjectionPoint(86);
    v68++;
FuzzerInjectionPoint(87);
}
FuzzerInjectionPoint(88);
v57[268435439] ??= -2028408876;
FuzzerInjectionPoint(89);
[-12,-54485,-646522833,-2147483649,2129450216,10278,-4294967297];
FuzzerInjectionPoint(90);
[-1742816516,-40008];
FuzzerInjectionPoint(91);
[-12,127,-9007199254740992,1000,19700,-256,0,17757];
FuzzerInjectionPoint(92);
new WeakMap();
FuzzerInjectionPoint(93);
class C90 {

}

new C90();
FuzzerInjectionPoint(96);
class C93 {

}
FuzzerInjectionPoint(98);
class C94 extends C93 {

}
FuzzerInjectionPoint(100);
const v95 = C94.apply;
FuzzerInjectionPoint(101);
try { v95(); } catch (e) {}
FuzzerInjectionPoint(102);
const v97 = { c: C94, ["268435456"]: C93 };

Math.cos();

new C1();
FuzzerInjectionPoint(105);
new C1();
FuzzerInjectionPoint(106);
[1.7976931348623157e+308,-1213.0599430182483,521974.15795241436,0.9999987759857292,0.059221649719063296,-1000.0,834.5818487532147,-305201.53871879296,245.21689474742038];
FuzzerInjectionPoint(107);
new BigUint64Array();
FuzzerInjectionPoint(108);
new Float64Array();
FuzzerInjectionPoint(109);
class C106 {

}
FuzzerInjectionPoint(111);
new C106();