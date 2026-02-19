
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigInt64Array(9);
FuzzerInjectionPoint(2);
new Int8Array(3250);
FuzzerInjectionPoint(3);
new BigInt64Array(64);
FuzzerInjectionPoint(4);
Float64Array.g = Float64Array;
FuzzerInjectionPoint(5);
const v13 = new Float64Array();
FuzzerInjectionPoint(6);
try { v13.subarray(Float64Array, -4294967297); } catch (e) {}
FuzzerInjectionPoint(7);
Int16Array.prototype;
FuzzerInjectionPoint(8);
257 + 257;
FuzzerInjectionPoint(9);
257 !== 257;
FuzzerInjectionPoint(10);
Uint32Array.name;
FuzzerInjectionPoint(11);
new Uint32Array();
FuzzerInjectionPoint(12);
const v24 = [3.304732527738121,0.4877264063496559,1000000.0,4.823372383858803,606234.7872324677,-2.0,0.7859162287329075,NaN];
FuzzerInjectionPoint(13);
class C25 {

}
FuzzerInjectionPoint(15);
function f28(a29, a30) {
FuzzerInjectionPoint(16);
    const v31 = {

        [a29]: a29,

        d: WeakSet,

        [WeakSet]: a30,

        h: a29,

        [a30]: WeakSet,

        b: C25,

    };
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f28();
FuzzerInjectionPoint(26);
const v35 = new Uint8Array(255);
FuzzerInjectionPoint(27);
v35.find(f28);
FuzzerInjectionPoint(28);
const v37 = v24.toSpliced();
FuzzerInjectionPoint(29);
try { v37.keys(); } catch (e) {}
FuzzerInjectionPoint(30);
[-5.247871027381583,0.5122999688958234,0.0,0.263746856067291];
FuzzerInjectionPoint(31);
const v40 = [1000000.0,-1000.0,7.704017034740125e+307,-0.0,-678398.9744410997,619617.7044031247];
FuzzerInjectionPoint(32);
v40[3] = v40;
FuzzerInjectionPoint(33);
const v41 = [-2147483649,341926594,5];
FuzzerInjectionPoint(34);
let v42;
FuzzerInjectionPoint(35);
try { v42 = v41.flat(); } catch (e) {}
FuzzerInjectionPoint(36);
v42.length;
FuzzerInjectionPoint(37);
[-2,-35837,12198,-632419548,1481344592,1073741824,1000,8,-36503,-1];
FuzzerInjectionPoint(38);
const v45 = [65537,5115,2147483647,64,-256,-9223372036854775807,-268435456,0];
FuzzerInjectionPoint(39);
let v46;
FuzzerInjectionPoint(40);
try { v46 = v45.forEach(); } catch (e) {}
FuzzerInjectionPoint(41);
v46 ?? v46;
FuzzerInjectionPoint(42);
const v49 = 536870889n + 536870889n;
FuzzerInjectionPoint(43);
[536870912,1979792005,-1024];
FuzzerInjectionPoint(44);
[43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(45);
"p" + 3250;
FuzzerInjectionPoint(46);
BigInt64Array.prototype = BigInt64Array;
FuzzerInjectionPoint(47);
const v57 = new BigInt64Array();
FuzzerInjectionPoint(48);
const v58 = v57?.entries;
FuzzerInjectionPoint(49);
try { new v58(); } catch (e) {}
FuzzerInjectionPoint(50);
function f60() {
FuzzerInjectionPoint(51);
    let v63 = -13;
FuzzerInjectionPoint(52);
    v63--;
FuzzerInjectionPoint(53);
    const v75 = {

        set e(a66) {
FuzzerInjectionPoint(55);
        },

    };
FuzzerInjectionPoint(57);
    const v76 = v75.e;
FuzzerInjectionPoint(58);
    v76 ?? v76;
FuzzerInjectionPoint(59);
    return v75;
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
const v78 = f60();
FuzzerInjectionPoint(62);
v78.d = v78;
FuzzerInjectionPoint(63);
const v79 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(64);
v79[5] = v79;
FuzzerInjectionPoint(65);
class C80 {

}
FuzzerInjectionPoint(67);
C80[2981] = C80;
FuzzerInjectionPoint(68);
let v81;
FuzzerInjectionPoint(69);
try { v81 = C80(); } catch (e) {}
FuzzerInjectionPoint(70);
v81 ?? v81;
FuzzerInjectionPoint(71);
const v83 = %WasmArray();
FuzzerInjectionPoint(72);
let v84 = 0;
FuzzerInjectionPoint(73);
for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(74);
    const v86 = v84 < 9;
FuzzerInjectionPoint(75);
    let v87;
FuzzerInjectionPoint(76);
    try { v87 = v86.toSpliced(); } catch (e) {}
FuzzerInjectionPoint(77);
    36 | 36;
FuzzerInjectionPoint(78);
    const v91 = 36 - 36;

    512 + 512;
FuzzerInjectionPoint(80);
    Date.parse(512);
FuzzerInjectionPoint(81);
    try { new Uint16Array(36, 36, v91); } catch (e) {}
FuzzerInjectionPoint(82);
    const v99 = new Float32Array();
FuzzerInjectionPoint(83);
    try { v99.reduceRight(v84); } catch (e) {}
FuzzerInjectionPoint(84);
    v99[1073741824] = Uint16Array;
FuzzerInjectionPoint(85);
    function F101(a103, a104, a105) {
FuzzerInjectionPoint(86);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(87);
        try { new a103(v40, v46, v40); } catch (e) {}
FuzzerInjectionPoint(88);
        try { a105.every(36); } catch (e) {}
FuzzerInjectionPoint(89);
        a104 ?? a104;
FuzzerInjectionPoint(90);
        Map.prototype = Map;
FuzzerInjectionPoint(91);
        class C110 extends Map {

        }
FuzzerInjectionPoint(93);
        const t92 = /[-123]/msgiy;
FuzzerInjectionPoint(94);
        t92[3724] >>>= 4;
FuzzerInjectionPoint(95);
        const v113 = a105?.entries;
FuzzerInjectionPoint(96);
        let v114;
FuzzerInjectionPoint(97);
        try { v114 = new v113(Uint32Array, v49, 257, v113, v13); } catch (e) {}
FuzzerInjectionPoint(98);
        v114 ?? v114;
FuzzerInjectionPoint(99);
        this.c = Array;
FuzzerInjectionPoint(100);
        this.c = v87;
FuzzerInjectionPoint(101);
        this.a = 1137335585n;
FuzzerInjectionPoint(102);
    }
FuzzerInjectionPoint(103);
    const v116 = new F101(F101, 4294967295n, v87);
FuzzerInjectionPoint(104);
    v116.b = v116;
FuzzerInjectionPoint(105);
    new F101(C80, v87, v79);
FuzzerInjectionPoint(106);
    v84++;
FuzzerInjectionPoint(107);
}