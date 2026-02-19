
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
[v9];
FuzzerInjectionPoint(6);
class C11 {

    #b = v2;

}
FuzzerInjectionPoint(9);
new C11();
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
}
FuzzerInjectionPoint(17);
const v19 = new F16();
FuzzerInjectionPoint(18);
new F16();
FuzzerInjectionPoint(19);
new F16();
FuzzerInjectionPoint(20);
const v22 = /Z[\011]h?/mdsgi;
FuzzerInjectionPoint(21);
v22.dotAll = v22;
FuzzerInjectionPoint(22);
/(?<a>.)\k<a>/vsiy;
FuzzerInjectionPoint(23);
const v24 = /H(?=)a+b|c/mvsi;
FuzzerInjectionPoint(24);
v24.dotAll = v24;
FuzzerInjectionPoint(25);
const v25 = /FOZ[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]/mvsg;
FuzzerInjectionPoint(26);
v25.d = v25;
FuzzerInjectionPoint(27);
/[[\0]]/mvs;
FuzzerInjectionPoint(28);
const v27 = /Ka?/mvi;
FuzzerInjectionPoint(29);
v27.toPrimitive = v27;
FuzzerInjectionPoint(30);
256 / 256;
FuzzerInjectionPoint(31);
Int8Array.e = Int8Array;
FuzzerInjectionPoint(32);
Int8Array.BYTES_PER_ELEMENT = Int8Array;
FuzzerInjectionPoint(33);
const v31 = new Int8Array(256);
FuzzerInjectionPoint(34);
v31[95] = v31;
FuzzerInjectionPoint(35);
try { new Uint32Array(3127, v19, Uint32Array); } catch (e) {}
FuzzerInjectionPoint(36);
const v35 = new Uint32Array(3127);
FuzzerInjectionPoint(37);
const v37 = 2455 % 2455;
FuzzerInjectionPoint(38);
v37 << v37;
FuzzerInjectionPoint(39);
const v40 = new BigInt64Array(2455);
FuzzerInjectionPoint(40);
function f41() {
FuzzerInjectionPoint(41);
    return v35;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
function f42(a43, a44, a45, a46) {
FuzzerInjectionPoint(44);
    a43 << a43;
FuzzerInjectionPoint(45);
    a45[1992];
FuzzerInjectionPoint(46);
    const v49 = a43 + a43;
FuzzerInjectionPoint(47);
    v49 / v49;
FuzzerInjectionPoint(48);
    const v51 = a44 >= a44;
FuzzerInjectionPoint(49);
    v51 && v51;
FuzzerInjectionPoint(50);
    let v53 = a45[127];
FuzzerInjectionPoint(51);
    v53++;
FuzzerInjectionPoint(52);
    const v65 = {

        get g() {
FuzzerInjectionPoint(54);
            const v59 = 3 || 3;
FuzzerInjectionPoint(55);
            !this;
FuzzerInjectionPoint(56);
            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(57);
            6 >>> 3;
FuzzerInjectionPoint(58);
            Math.log(6);
FuzzerInjectionPoint(59);
            return v59 ** v59;
FuzzerInjectionPoint(60);
        },

    };
FuzzerInjectionPoint(62);
    v65.g = v65;
FuzzerInjectionPoint(63);
    v65.c = v65;
FuzzerInjectionPoint(64);
    return v65;
FuzzerInjectionPoint(65);
}
FuzzerInjectionPoint(66);
let v66 = f42(256, 256, v40, v35);
FuzzerInjectionPoint(67);
f42(2455, 3127, BigInt64Array, v66);
FuzzerInjectionPoint(68);
const v68 = f42(3127, 256, f42, 2455);
FuzzerInjectionPoint(69);
v68.g = v68;
FuzzerInjectionPoint(70);
const v69 = f41();
FuzzerInjectionPoint(71);
let v70;
FuzzerInjectionPoint(72);
try { v70 = v69.reverse(); } catch (e) {}
FuzzerInjectionPoint(73);
const v71 = v70?.findLastIndex;
FuzzerInjectionPoint(74);
try { new v71(v22); } catch (e) {}
FuzzerInjectionPoint(75);
%PrepareFunctionForOptimization(f41);
FuzzerInjectionPoint(76);
const v73 = f41();
FuzzerInjectionPoint(77);
try { v73.reverse(); } catch (e) {}
FuzzerInjectionPoint(78);
const v75 = f41();
FuzzerInjectionPoint(79);
%OptimizeMaglevOnNextCall(f41);
FuzzerInjectionPoint(80);
let v76 = f41();
FuzzerInjectionPoint(81);
[v66,v76,...BigInt64Array] = v69;
FuzzerInjectionPoint(82);
new Uint32Array(v75, 2455, v76);
FuzzerInjectionPoint(83);
new Date();