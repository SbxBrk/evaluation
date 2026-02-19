
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.c = 45204;
FuzzerInjectionPoint(4);
    this.h = 45204;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v3 = new F0();
FuzzerInjectionPoint(7);
const v4 = new F0();
FuzzerInjectionPoint(8);
const v5 = new F0();
FuzzerInjectionPoint(9);
function f6() {
FuzzerInjectionPoint(10);
    return v4;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
~536870887;
FuzzerInjectionPoint(13);
const v10 = /ha/ds;
FuzzerInjectionPoint(14);
v10.dotAll;
FuzzerInjectionPoint(15);
/(?!(a))\1G/dvgiy;
FuzzerInjectionPoint(16);
const v13 = /[]ia*b|c/mugy;
FuzzerInjectionPoint(17);
class C14 extends f6 {

    [-15311];

    static #h;

    valueOf(a16, a17, a18, a19) {
FuzzerInjectionPoint(21);
        const v20 = {

            apply: f6,

            call: f6,

            construct: f6,

            defineProperty: f6,

            deleteProperty: f6,

            get: f6,

            getOwnPropertyDescriptor: f6,

            has: f6,

            isExtensible: f6,

            ownKeys: f6,

            preventExtensions: f6,

            set: f6,

            setPrototypeOf: f6,

        };
FuzzerInjectionPoint(36);
        new Proxy(a17, v20);
FuzzerInjectionPoint(37);
        return v5;
FuzzerInjectionPoint(38);
    }

}
FuzzerInjectionPoint(40);
new C14();
FuzzerInjectionPoint(41);
new C14();
FuzzerInjectionPoint(42);
const v25 = new C14();
FuzzerInjectionPoint(43);
const v28 = new Array(257);
FuzzerInjectionPoint(44);
try { v28.sort(v10); } catch (e) {}
FuzzerInjectionPoint(45);
const v30 = [2147483648,512,-9,14660,0,-9223372036854775808,-268435456,-2147483648,0];
FuzzerInjectionPoint(46);
const v31 = v30[8];
FuzzerInjectionPoint(47);
v31 - v31;
FuzzerInjectionPoint(48);
const v33 = v31 << v31;
FuzzerInjectionPoint(49);
const v34 = [-128,1,-4294967296];
FuzzerInjectionPoint(50);
let v35;
FuzzerInjectionPoint(51);
try { v35 = v34.reduceRight(v34); } catch (e) {}
FuzzerInjectionPoint(52);
const v36 = v35 ?? v35;
FuzzerInjectionPoint(53);
v36 ?? v36;
FuzzerInjectionPoint(54);
BigUint64Array.prototype = BigUint64Array;
FuzzerInjectionPoint(55);
Int32Array.prototype = Int32Array;
FuzzerInjectionPoint(56);
const v41 = new Int32Array(0);
FuzzerInjectionPoint(57);
let v42;
FuzzerInjectionPoint(58);
try { v42 = v41.lastIndexOf(v28); } catch (e) {}
FuzzerInjectionPoint(59);
v42 % v42;
FuzzerInjectionPoint(60);
Uint16Array.BYTES_PER_ELEMENT = Uint16Array;
FuzzerInjectionPoint(61);
const v45 = new Uint16Array();
FuzzerInjectionPoint(62);
v45.join(v45);
FuzzerInjectionPoint(63);
const v49 = new Uint32Array(391);
FuzzerInjectionPoint(64);
try { Uint16Array.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(65);
try { new Uint16Array(); } catch (e) {}
FuzzerInjectionPoint(66);
const v53 = 79 + 79;
FuzzerInjectionPoint(67);
Uint8ClampedArray.prototype = Uint8ClampedArray;
FuzzerInjectionPoint(68);
const v55 = /(?=a){9,10}aH0a(?!bbb|bb)cSe90/gi;
FuzzerInjectionPoint(69);
v55.dotAll;
FuzzerInjectionPoint(70);
const v57 = /SnLa.Aa(?!bbb|bb)c*/dvgiy;
FuzzerInjectionPoint(71);
v57.dotAll = v57;
FuzzerInjectionPoint(72);
/7Nar[a-zA-Z0-9]2[xyz]/ui;
FuzzerInjectionPoint(73);
2.220446049250313e-16 >>> 2.220446049250313e-16;
FuzzerInjectionPoint(74);
2.220446049250313e-16 + 2.220446049250313e-16;
FuzzerInjectionPoint(75);
const v63 = Int16Array[45];
FuzzerInjectionPoint(76);
v63 ?? v63;
FuzzerInjectionPoint(77);
let v66 = Uint8Array.length;
FuzzerInjectionPoint(78);
v66--;
FuzzerInjectionPoint(79);
v66 - v66;
FuzzerInjectionPoint(80);
/(((\xed\xa0\x80))\x02\xed\xb0\x80)/mudsiy;
FuzzerInjectionPoint(81);
Array(v33);
FuzzerInjectionPoint(82);
new Float32Array(BigUint64Array, v30);
FuzzerInjectionPoint(83);
try { Uint32Array(Uint32Array, v53); } catch (e) {}
FuzzerInjectionPoint(84);
try { Uint32Array(v13); } catch (e) {}
FuzzerInjectionPoint(85);
function f75() {
FuzzerInjectionPoint(86);
    BigUint64Array.from(v3);
FuzzerInjectionPoint(87);
    try { BigUint64Array.drop(); } catch (e) {}
FuzzerInjectionPoint(88);
    try { BigUint64Array(); } catch (e) {}
FuzzerInjectionPoint(89);
    try { BigUint64Array.findIndex(v49); } catch (e) {}
FuzzerInjectionPoint(90);
    let v80 = -4294967295;
FuzzerInjectionPoint(91);
    v80--;
FuzzerInjectionPoint(92);
    function f82(a83) {
FuzzerInjectionPoint(93);
        return v80;
FuzzerInjectionPoint(94);
    }
FuzzerInjectionPoint(95);
    return v30;
FuzzerInjectionPoint(96);
}
FuzzerInjectionPoint(97);
f75();
FuzzerInjectionPoint(98);
function f85(a86, a87, a88, a89) {
FuzzerInjectionPoint(99);
    return a87;
FuzzerInjectionPoint(100);
}
FuzzerInjectionPoint(101);
f85(v55);
FuzzerInjectionPoint(102);
f75();
FuzzerInjectionPoint(103);
%OptimizeMaglevOnNextCall(f75);
FuzzerInjectionPoint(104);
const v92 = f75();
FuzzerInjectionPoint(105);
try { v92.filter(v25); } catch (e) {}