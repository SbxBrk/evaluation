
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.g = 27306;
FuzzerInjectionPoint(4);
    this.d = 27306;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v3 = new F0();
FuzzerInjectionPoint(7);
const v4 = new F0();
FuzzerInjectionPoint(8);
const v5 = new F0();
FuzzerInjectionPoint(9);
function F6(a8) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    a8.g = a8;
FuzzerInjectionPoint(12);
    this.b = a8;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F6(v3);
FuzzerInjectionPoint(15);
new F6(v4);
FuzzerInjectionPoint(16);
new F6(v5);
FuzzerInjectionPoint(17);
new Uint16Array();
FuzzerInjectionPoint(18);
new Uint32Array();
FuzzerInjectionPoint(19);
35 / 35;
FuzzerInjectionPoint(20);
new Float64Array();
FuzzerInjectionPoint(21);
function f20() {
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
function f21() {
FuzzerInjectionPoint(24);
    return f20;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
try { new f21(); } catch (e) {}
FuzzerInjectionPoint(27);
[f20];
FuzzerInjectionPoint(28);
const v24 = [];
FuzzerInjectionPoint(29);
[];
FuzzerInjectionPoint(30);
class C26 extends f21 {

    static 268435441 = v24;

    2588481671;

    static #a;

    get h() {
FuzzerInjectionPoint(35);
        const v28 = %WasmArray();
FuzzerInjectionPoint(36);
        const v32 = Math.asin();
FuzzerInjectionPoint(37);
        Object.defineProperty(this, 9, { configurable: true, enumerable: true, value: 15 });
FuzzerInjectionPoint(38);
        return v32;
FuzzerInjectionPoint(39);
        super.c = this;
FuzzerInjectionPoint(40);
        !v28;
FuzzerInjectionPoint(41);
        (-1.5142589953524457).clz32();
FuzzerInjectionPoint(42);
        Math.cosh();
FuzzerInjectionPoint(43);
        return 2147483647;
FuzzerInjectionPoint(44);
    }

}
FuzzerInjectionPoint(46);
try { new C26(); } catch (e) {}
FuzzerInjectionPoint(47);
new C26();
FuzzerInjectionPoint(48);
const v39 = new C26();
FuzzerInjectionPoint(49);
-54679 ^ -54679;
FuzzerInjectionPoint(50);
let v42 = 4;
FuzzerInjectionPoint(51);
v42--;
FuzzerInjectionPoint(52);
let v44 = 256;
FuzzerInjectionPoint(53);
new Int8Array();
FuzzerInjectionPoint(54);
Uint32Array.e = Uint32Array;
FuzzerInjectionPoint(55);
const v48 = new Uint32Array();
FuzzerInjectionPoint(56);
const v51 = new BigInt64Array(f21);
FuzzerInjectionPoint(57);
try { v51.reduceRight(Uint32Array); } catch (e) {}
FuzzerInjectionPoint(58);
function f53() {
FuzzerInjectionPoint(59);
    return v48;
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
f53.d = f53;
FuzzerInjectionPoint(62);
function f54(a55, a56, a57, a58) {
FuzzerInjectionPoint(63);
    const v69 = {

        get g() {
FuzzerInjectionPoint(65);
            const v63 = 3 || 6;
FuzzerInjectionPoint(66);
            !v63;
FuzzerInjectionPoint(67);
            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(68);
            6 >>> 3;
FuzzerInjectionPoint(69);
            Math.log(6);
FuzzerInjectionPoint(70);
            return v63 || v63;
FuzzerInjectionPoint(71);
        },

    };
FuzzerInjectionPoint(73);
    return a58;
FuzzerInjectionPoint(74);
}
FuzzerInjectionPoint(75);
-4 + -4;
FuzzerInjectionPoint(76);
-9.33170269049412e+307 & -9.33170269049412e+307;
FuzzerInjectionPoint(77);
const v76 = -4 | 256;
FuzzerInjectionPoint(78);
v76 | v76;
FuzzerInjectionPoint(79);
Math.log1p(v51);
FuzzerInjectionPoint(80);
-(~v39);
FuzzerInjectionPoint(81);
const v81 = Math.cbrt(-9.33170269049412e+307);
FuzzerInjectionPoint(82);
v81 & v81;
FuzzerInjectionPoint(83);
v76 >>> -9.33170269049412e+307;
FuzzerInjectionPoint(84);
try { v44.toString(); } catch (e) {}
FuzzerInjectionPoint(85);
const t84 = 3127;
FuzzerInjectionPoint(86);
t84[2476] = 3127;
FuzzerInjectionPoint(87);
f54 >> f54;
FuzzerInjectionPoint(88);
const v86 = f53();
FuzzerInjectionPoint(89);
%PrepareFunctionForOptimization(f53);
FuzzerInjectionPoint(90);
f53();
FuzzerInjectionPoint(91);
const v88 = f53();
FuzzerInjectionPoint(92);
try { v88.filter(v39); } catch (e) {}
FuzzerInjectionPoint(93);
%OptimizeMaglevOnNextCall(f53);
FuzzerInjectionPoint(94);
let v90 = f53();
FuzzerInjectionPoint(95);
v90.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(96);
[v44,v90,...BigInt64Array] = v86;
FuzzerInjectionPoint(97);
new Uint32Array(v88, 2455, v90);
FuzzerInjectionPoint(98);
new Date();