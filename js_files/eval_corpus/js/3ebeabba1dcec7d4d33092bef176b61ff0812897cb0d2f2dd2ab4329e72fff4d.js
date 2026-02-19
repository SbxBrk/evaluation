
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.g = -256;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = new F0();
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);
const v6 = /Z[\011]h?/mdsgi;
FuzzerInjectionPoint(9);
v6.dotAll = v6;
FuzzerInjectionPoint(10);
/((?<a>(?<b>(?<c>(?<d>.).).).))/vsiy;
FuzzerInjectionPoint(11);
const v8 = /H(?=)a+b|c/mvsi;
FuzzerInjectionPoint(12);
v8.dotAll = v8;
FuzzerInjectionPoint(13);
const v9 = /FOZ[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]/mvsg;
FuzzerInjectionPoint(14);
v9.d = v9;
FuzzerInjectionPoint(15);
/[[\0]]/mvs;
FuzzerInjectionPoint(16);
const v11 = /Ka?/mvi;
FuzzerInjectionPoint(17);
v11.sticky = v11;
FuzzerInjectionPoint(18);
256 / 256;
FuzzerInjectionPoint(19);
Int8Array.e = Int8Array;
FuzzerInjectionPoint(20);
Int8Array.BYTES_PER_ELEMENT = Int8Array;
FuzzerInjectionPoint(21);
const v15 = new Int8Array(256);
FuzzerInjectionPoint(22);
v15[95] = v15;
FuzzerInjectionPoint(23);
try { new Uint32Array(3127, v3, Uint32Array); } catch (e) {}
FuzzerInjectionPoint(24);
const v19 = new Uint32Array(3127);
FuzzerInjectionPoint(25);
const v21 = 2455 % 2455;
FuzzerInjectionPoint(26);
v21 - v21;
FuzzerInjectionPoint(27);
const v24 = new BigInt64Array(2455);
FuzzerInjectionPoint(28);
function f25() {
FuzzerInjectionPoint(29);
    return v19;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
function f26(a27, a28, a29, a30) {
FuzzerInjectionPoint(32);
    a27 << a27;
FuzzerInjectionPoint(33);
    a29[1992];
FuzzerInjectionPoint(34);
    const v33 = a27 + a27;
FuzzerInjectionPoint(35);
    v33 / v33;
FuzzerInjectionPoint(36);
    const v35 = a28 >= a28;
FuzzerInjectionPoint(37);
    v35 && v35;
FuzzerInjectionPoint(38);
    let v37 = a29[127];
FuzzerInjectionPoint(39);
    v37++;
FuzzerInjectionPoint(40);
    const v49 = {

        get g() {
FuzzerInjectionPoint(42);
            const v43 = 3 || 3;
FuzzerInjectionPoint(43);
            !this;
FuzzerInjectionPoint(44);
            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(45);
            6 >>> 3;
FuzzerInjectionPoint(46);
            Math.log(6);
FuzzerInjectionPoint(47);
            return v43 || v43;
FuzzerInjectionPoint(48);
        },

    };
FuzzerInjectionPoint(50);
    v49.g = v49;
FuzzerInjectionPoint(51);
    v49.c = v49;
FuzzerInjectionPoint(52);
    return v49;
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
let v50 = f26(256, 256, v24, v19);
FuzzerInjectionPoint(55);
f26(2455, 3127, BigInt64Array, v50);
FuzzerInjectionPoint(56);
const v52 = f26(3127, 256, f26, 2455);
FuzzerInjectionPoint(57);
v52.g = v52;
FuzzerInjectionPoint(58);
const v53 = f25();
FuzzerInjectionPoint(59);
let v54;
FuzzerInjectionPoint(60);
try { v54 = v53.reverse(); } catch (e) {}
FuzzerInjectionPoint(61);
const v55 = v54?.findLastIndex;
FuzzerInjectionPoint(62);
try { new v55(v6); } catch (e) {}
FuzzerInjectionPoint(63);
%PrepareFunctionForOptimization(f25);
FuzzerInjectionPoint(64);
const v57 = f25();
FuzzerInjectionPoint(65);
try { v57.reverse(); } catch (e) {}
FuzzerInjectionPoint(66);
const v59 = f25();
FuzzerInjectionPoint(67);
%OptimizeMaglevOnNextCall(f25);
FuzzerInjectionPoint(68);
let v60 = f25();
FuzzerInjectionPoint(69);
[v50,v60,...BigInt64Array] = v53;
FuzzerInjectionPoint(70);
new Uint32Array(v59, 2455, v60);
FuzzerInjectionPoint(71);
new Date();