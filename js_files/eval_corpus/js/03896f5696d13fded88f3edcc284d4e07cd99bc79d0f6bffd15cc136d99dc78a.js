
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int16Array.e = Int16Array;
FuzzerInjectionPoint(2);
new Int16Array();
FuzzerInjectionPoint(3);
const v8 = (1024)?.reduce;
FuzzerInjectionPoint(4);
try { new v8(); } catch (e) {}
FuzzerInjectionPoint(5);
try { (1024).lastIndexOf(); } catch (e) {}
FuzzerInjectionPoint(6);
class C11 {

    734 = 8;

    #h;

}
FuzzerInjectionPoint(10);
try { new C11(); } catch (e) {}
FuzzerInjectionPoint(11);
new C11();
FuzzerInjectionPoint(12);
new C11();
FuzzerInjectionPoint(13);
new C11();
FuzzerInjectionPoint(14);
class C16 {

    #b = 8;

}
FuzzerInjectionPoint(17);
C16.g = C16;
FuzzerInjectionPoint(18);
try { new C16(); } catch (e) {}
FuzzerInjectionPoint(19);
try { C16.toString(); } catch (e) {}
FuzzerInjectionPoint(20);
try { new C16(C16, C16); } catch (e) {}
FuzzerInjectionPoint(21);
function F20() {
FuzzerInjectionPoint(22);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(23);
    try { this.constructor(); } catch (e) {}
FuzzerInjectionPoint(24);
    -256 | -256;
FuzzerInjectionPoint(25);
    this.g = -256;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
const v25 = new F20();
FuzzerInjectionPoint(28);
v25.g = v25;
FuzzerInjectionPoint(29);
new F20();
FuzzerInjectionPoint(30);
new F20();
FuzzerInjectionPoint(31);
const v28 = /Z[\011]h?/mdsgi;
FuzzerInjectionPoint(32);
v28.f = v28;
FuzzerInjectionPoint(33);
v28.dotAll = v28;
FuzzerInjectionPoint(34);
/(?<a>.)\k<a>/vsiy;
FuzzerInjectionPoint(35);
const v30 = /H(?=)a+b|c/mvsi;
FuzzerInjectionPoint(36);
v30.dotAll = v30;
FuzzerInjectionPoint(37);
const v31 = /FOZ[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]/mvsg;
FuzzerInjectionPoint(38);
v31.d = v31;
FuzzerInjectionPoint(39);
/[[\0]]/mvs;
FuzzerInjectionPoint(40);
const v33 = /Ka?/mvi;
FuzzerInjectionPoint(41);
v33.toPrimitive = v33;
FuzzerInjectionPoint(42);
let v34 = 256;
FuzzerInjectionPoint(43);
v34 / v34;
FuzzerInjectionPoint(44);
Int8Array.e = Int8Array;
FuzzerInjectionPoint(45);
Int8Array.BYTES_PER_ELEMENT = Int8Array;
FuzzerInjectionPoint(46);
const v37 = Int8Array?.constructor;
FuzzerInjectionPoint(47);
try { new v37(1024, v28); } catch (e) {}
FuzzerInjectionPoint(48);
Int8Array[95] = Int8Array;
FuzzerInjectionPoint(49);
const t48 = 3127;
FuzzerInjectionPoint(50);
t48[1181] = 3127;
FuzzerInjectionPoint(51);
const v41 = new Uint32Array();
FuzzerInjectionPoint(52);
~2455;
FuzzerInjectionPoint(53);
2455 << 2455;
FuzzerInjectionPoint(54);
BigInt64Array.name = BigInt64Array;
FuzzerInjectionPoint(55);
function f46() {
FuzzerInjectionPoint(56);
    return v41;
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
function f47(a48, a49, a50, a51) {
FuzzerInjectionPoint(59);
    a48 / a48;
FuzzerInjectionPoint(60);
    a50[2023];
FuzzerInjectionPoint(61);
    a48 << a48;
FuzzerInjectionPoint(62);
    a50[1992];
FuzzerInjectionPoint(63);
    a48 / a48;
FuzzerInjectionPoint(64);
    a49 && a49;
FuzzerInjectionPoint(65);
    const v73 = {

        get g() {
FuzzerInjectionPoint(67);
            function f59() {
FuzzerInjectionPoint(68);
                const v60 = {};
FuzzerInjectionPoint(69);
                Int32Array.set(286462.6141604115);
FuzzerInjectionPoint(70);
            }
FuzzerInjectionPoint(71);
            f59();
FuzzerInjectionPoint(72);
            %PrepareFunctionForOptimization(f59);
FuzzerInjectionPoint(73);
            %OptimizeMaglevOnNextCall(f59);
FuzzerInjectionPoint(74);
            f59();
FuzzerInjectionPoint(75);
            !this;
FuzzerInjectionPoint(76);
            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(77);
            6 >>> 3;
FuzzerInjectionPoint(78);
            Math.log(6);
FuzzerInjectionPoint(79);
            return 3;
FuzzerInjectionPoint(80);
        },

    };
FuzzerInjectionPoint(82);
    try { new v73(a50, a50); } catch (e) {}
FuzzerInjectionPoint(83);
    v73.g = v73;
FuzzerInjectionPoint(84);
    v73.c = v73;
FuzzerInjectionPoint(85);
    return v73;
FuzzerInjectionPoint(86);
}
FuzzerInjectionPoint(87);
v34.b = v34;
FuzzerInjectionPoint(88);
f47(2455, 3127, BigInt64Array, v34);
FuzzerInjectionPoint(89);
const t87 = 2455;
FuzzerInjectionPoint(90);
t87.b = 2455;
FuzzerInjectionPoint(91);
const t90 = 2455;
FuzzerInjectionPoint(92);
t90.g = 2455;
FuzzerInjectionPoint(93);
const v76 = f46();
FuzzerInjectionPoint(94);
const v77 = v76?.findLastIndex;
FuzzerInjectionPoint(95);
%PrepareFunctionForOptimization(f46);
FuzzerInjectionPoint(96);
try { f46.join(F20); } catch (e) {}
FuzzerInjectionPoint(97);
const v79 = f46?.constructor;
FuzzerInjectionPoint(98);
try { new v79(v77, v77, Int8Array); } catch (e) {}
FuzzerInjectionPoint(99);
%OptimizeMaglevOnNextCall(f46);
FuzzerInjectionPoint(100);
let v81 = f46();
FuzzerInjectionPoint(101);
[v34,v81,...BigInt64Array] = v76;
FuzzerInjectionPoint(102);
new Uint32Array(f46, 2455, v81);
FuzzerInjectionPoint(103);
new Date();
FuzzerInjectionPoint(104);
new Int16Array(2255);
FuzzerInjectionPoint(105);
new Float32Array(8);
FuzzerInjectionPoint(106);
9 + 9;
FuzzerInjectionPoint(107);
new BigUint64Array(9);
FuzzerInjectionPoint(108);
-1.7976931348623157e+308 + -1.7976931348623157e+308;
FuzzerInjectionPoint(109);
function F99(a101) {
FuzzerInjectionPoint(110);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(111);
}
FuzzerInjectionPoint(112);
try { new F99(v76); } catch (e) {}
FuzzerInjectionPoint(113);
let v103 = 10;
FuzzerInjectionPoint(114);
for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(115);
    v103--;
FuzzerInjectionPoint(116);
    const v108 = Math.atanh(3);
FuzzerInjectionPoint(117);
    v108 - v108;
FuzzerInjectionPoint(118);
    +Uint32Array || -2.2250738585072014e-308;
FuzzerInjectionPoint(119);
}
FuzzerInjectionPoint(120);
class C112 {

}
FuzzerInjectionPoint(122);
const v113 = new C112();
FuzzerInjectionPoint(123);
v113?.__defineGetter__;
FuzzerInjectionPoint(124);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(125);
    const v115 = new C112();
FuzzerInjectionPoint(126);
    try { v115.constructor(); } catch (e) {}
FuzzerInjectionPoint(127);
}