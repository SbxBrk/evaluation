
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(8);
FuzzerInjectionPoint(2);
const v5 = new Int16Array(11);
FuzzerInjectionPoint(3);
const v8 = new Int32Array(1024);
FuzzerInjectionPoint(4);
const v9 = [11,v8];
FuzzerInjectionPoint(5);
let v10 = [v9];
FuzzerInjectionPoint(6);
class C11 {

    #b = v2;

}
FuzzerInjectionPoint(9);
const v12 = new C11();
FuzzerInjectionPoint(10);
new C11();
FuzzerInjectionPoint(11);
new C11();
FuzzerInjectionPoint(12);
[8,v2,v9,v5,1024];
FuzzerInjectionPoint(13);
function F16() {
FuzzerInjectionPoint(14);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
    this.g = -256;
FuzzerInjectionPoint(16);
    --v10;
FuzzerInjectionPoint(17);
    v2 instanceof Int16Array;
FuzzerInjectionPoint(18);
    new Uint8Array(1449);
FuzzerInjectionPoint(19);
    new Int16Array(3);
FuzzerInjectionPoint(20);
    new Int32Array(505);
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v31 = new F16();
FuzzerInjectionPoint(23);
new F16();
FuzzerInjectionPoint(24);
const v33 = new F16();
FuzzerInjectionPoint(25);
const v34 = /Z[\011]h?/mdsgi;
FuzzerInjectionPoint(26);
v34.dotAll = v34;
FuzzerInjectionPoint(27);
/(?<a>.)\k<a>/vsiy;
FuzzerInjectionPoint(28);
const v36 = /H(?=)a+b|c/mvsi;
FuzzerInjectionPoint(29);
v36.dotAll = v36;
FuzzerInjectionPoint(30);
const v37 = /FOZ[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]/mvsg;
FuzzerInjectionPoint(31);
v37.d = v37;
FuzzerInjectionPoint(32);
try { v33.m(); } catch (e) {}
FuzzerInjectionPoint(33);
for (let v39 = 0; v39 < 32; v39++) {
FuzzerInjectionPoint(34);
    v12["p" + v39] = v39;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
/[[\0]]/mvs;
FuzzerInjectionPoint(37);
const v43 = /Ka?/mvi;
FuzzerInjectionPoint(38);
v43.toPrimitive = v43;
FuzzerInjectionPoint(39);
256 / 256;
FuzzerInjectionPoint(40);
Int8Array.e = Int8Array;
FuzzerInjectionPoint(41);
Int8Array.BYTES_PER_ELEMENT = Int8Array;
FuzzerInjectionPoint(42);
const v47 = new Int8Array(256);
FuzzerInjectionPoint(43);
v47[95] = v47;
FuzzerInjectionPoint(44);
let v50;
FuzzerInjectionPoint(45);
try { v50 = new Uint32Array(3127, v31, Uint32Array); } catch (e) {}
FuzzerInjectionPoint(46);
const v51 = new Uint32Array(3127);
FuzzerInjectionPoint(47);
const v53 = 2455 % 2455;
FuzzerInjectionPoint(48);
v53 << v53;
FuzzerInjectionPoint(49);
const v56 = new BigInt64Array(2455);
FuzzerInjectionPoint(50);
function f57() {
FuzzerInjectionPoint(51);
    return v51;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
function f58(a59, a60, a61, a62) {
FuzzerInjectionPoint(54);
    a59 << a59;
FuzzerInjectionPoint(55);
    a61[1992];
FuzzerInjectionPoint(56);
    const v65 = a59 + a59;
FuzzerInjectionPoint(57);
    v65 / v65;
FuzzerInjectionPoint(58);
    const v67 = a60 >= a60;
FuzzerInjectionPoint(59);
    const v68 = v67 && v67;
FuzzerInjectionPoint(60);
    let v69 = a61[127];
FuzzerInjectionPoint(61);
    v69++;
FuzzerInjectionPoint(62);
    const v84 = {

        get g() {
FuzzerInjectionPoint(64);
            v34.ignoreCase = v50;
FuzzerInjectionPoint(65);
            v68 & this;
FuzzerInjectionPoint(66);
            try {
FuzzerInjectionPoint(67);
                new C11();
FuzzerInjectionPoint(68);
            } catch(e76) {
FuzzerInjectionPoint(69);
            }
FuzzerInjectionPoint(70);
            const v78 = 3 || 3;
FuzzerInjectionPoint(71);
            !this;
FuzzerInjectionPoint(72);
            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(73);
            6 >>> 3;
FuzzerInjectionPoint(74);
            Math.log(6);
FuzzerInjectionPoint(75);
            return v78 ** v78;
FuzzerInjectionPoint(76);
        },

    };
FuzzerInjectionPoint(78);
    v84.g = v84;
FuzzerInjectionPoint(79);
    v84.c = v84;
FuzzerInjectionPoint(80);
    return v84;
FuzzerInjectionPoint(81);
}
FuzzerInjectionPoint(82);
let v85 = f58(256, 256, v56, v51);
FuzzerInjectionPoint(83);
f58(2455, 3127, BigInt64Array, v85);
FuzzerInjectionPoint(84);
const v87 = f58(3127, 256, f58, 2455);
FuzzerInjectionPoint(85);
v87.g = v87;
FuzzerInjectionPoint(86);
const v88 = f57();
FuzzerInjectionPoint(87);
let v89;
FuzzerInjectionPoint(88);
try { v89 = v88.reverse(); } catch (e) {}
FuzzerInjectionPoint(89);
const v90 = v89?.findLastIndex;
FuzzerInjectionPoint(90);
try { new v90(v34); } catch (e) {}
FuzzerInjectionPoint(91);
%PrepareFunctionForOptimization(f57);
FuzzerInjectionPoint(92);
const v92 = f57();
FuzzerInjectionPoint(93);
try { v92.reverse(); } catch (e) {}
FuzzerInjectionPoint(94);
const v94 = f57();
FuzzerInjectionPoint(95);
%OptimizeMaglevOnNextCall(f57);
FuzzerInjectionPoint(96);
let v95 = f57();
FuzzerInjectionPoint(97);
[v85,v95,...BigInt64Array] = v88;
FuzzerInjectionPoint(98);
new Uint32Array(v94, 2455, v95);
FuzzerInjectionPoint(99);
new Date();