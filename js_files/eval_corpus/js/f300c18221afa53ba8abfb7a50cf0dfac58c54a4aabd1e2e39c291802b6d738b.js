
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(127);
FuzzerInjectionPoint(2);
Uint32Array.name = Uint32Array;
FuzzerInjectionPoint(3);
new Uint32Array(2795);
FuzzerInjectionPoint(4);
class C7 {

    static 2;

}
FuzzerInjectionPoint(7);
C7.name = C7;
FuzzerInjectionPoint(8);
const v8 = new C7();
FuzzerInjectionPoint(9);
const v9 = v8?.__defineGetter__;
FuzzerInjectionPoint(10);
try { new v9(v2, v2); } catch (e) {}
FuzzerInjectionPoint(11);
new C7();
FuzzerInjectionPoint(12);
function F17(a19, a20, a21) {
FuzzerInjectionPoint(13);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
    const v22 = this?.constructor;
FuzzerInjectionPoint(15);
    try { new v22(a20, 2795, 2795); } catch (e) {}
FuzzerInjectionPoint(16);
    a21 ?? a21;
FuzzerInjectionPoint(17);
    -(a20 << a20);
FuzzerInjectionPoint(18);
    this.c = a21;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v27 = new F17();
FuzzerInjectionPoint(21);
new F17(11, 1000n);
FuzzerInjectionPoint(22);
const v29 = [-7.055236692561263e+307,1.0];
FuzzerInjectionPoint(23);
try { v29.some(59429n); } catch (e) {}
FuzzerInjectionPoint(24);
const v31 = [-4.953862804525685e+307,-1.7976931348623157e+308,145.1947456358514,-1000000000.0,1000.0,-1000000000.0,2.220446049250313e-16,-335954.95458312705];
FuzzerInjectionPoint(25);
const v32 = [1.7976931348623157e+308,0.7079798784695729,-659.0314190060387];
FuzzerInjectionPoint(26);
try { v32.findIndex(v27); } catch (e) {}
FuzzerInjectionPoint(27);
let v35 = 257;
FuzzerInjectionPoint(28);
const v36 = [-3.0,-3.0,9.979479837405005,291.39304012444336,-5.0,-4.0,-509.97514388984877,-3.0,0.9960639624260388];
FuzzerInjectionPoint(29);
try { v36.concat(-28856); } catch (e) {}
FuzzerInjectionPoint(30);
class C40 {

    constructor(a42, a43) {
FuzzerInjectionPoint(32);
        this[2818] = this;
FuzzerInjectionPoint(33);
        a43 ?? a43;
FuzzerInjectionPoint(34);
        this[2818] = this;
FuzzerInjectionPoint(35);
        for (let v45 = 0; v45 < 73; v45++) {
FuzzerInjectionPoint(36);
            v45 % v45;
FuzzerInjectionPoint(37);
        }
FuzzerInjectionPoint(38);
        try { new Symbol(); } catch (e) {}
FuzzerInjectionPoint(39);
        const v49 = {};
FuzzerInjectionPoint(40);
        [4294967297,0,1];
FuzzerInjectionPoint(41);
    }

    2818;

}
FuzzerInjectionPoint(44);
C40.name;
FuzzerInjectionPoint(45);
new C40(Array);
FuzzerInjectionPoint(46);
const v53 = new C40();
FuzzerInjectionPoint(47);
const v54 = new C40(v36, Array);
FuzzerInjectionPoint(48);
v54[2818] = v54;
FuzzerInjectionPoint(49);
const v55 = [-1000.0,-2.220446049250313e-16,0.6887866808183691,-1000000000000.0,-1000000000000.0];
FuzzerInjectionPoint(50);
v55[2] = v55;
FuzzerInjectionPoint(51);
const v58 = Uint32Array ** 127;
FuzzerInjectionPoint(52);
let v59 = v54.a;
FuzzerInjectionPoint(53);
v59 ?? v59;
FuzzerInjectionPoint(54);
new Uint16Array(637);

Uint8Array.d = Uint8Array;
FuzzerInjectionPoint(56);
const v66 = new Uint8Array(1065);
FuzzerInjectionPoint(57);
-3;
FuzzerInjectionPoint(58);
new Float32Array(3);
FuzzerInjectionPoint(59);
const v73 = [43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(60);
v73[2] = v73;
FuzzerInjectionPoint(61);
const v74 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(62);
class C75 {

}
FuzzerInjectionPoint(64);
for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(65);
    v74[5] = v74;
FuzzerInjectionPoint(66);
    function F77(a79, a80, a81) {
FuzzerInjectionPoint(67);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(68);
        a79 ?? a79;
FuzzerInjectionPoint(69);
        a80 ?? a80;
FuzzerInjectionPoint(70);
        a81 ?? a81;
FuzzerInjectionPoint(71);
        let v85;
FuzzerInjectionPoint(72);
        try { v85 = new a81(Uint32Array, 536870889n, v35, a81, Float64Array); } catch (e) {}
FuzzerInjectionPoint(73);
        const v86 = v85 ?? v85;
FuzzerInjectionPoint(74);
        v59 = Uint16Array;
FuzzerInjectionPoint(75);
        [F77,F77,v66,v86,C75];
FuzzerInjectionPoint(76);
        const v88 = [F77,a80,Array,v85,a80];
FuzzerInjectionPoint(77);
        try { v88.pop(); } catch (e) {}
FuzzerInjectionPoint(78);
        v31[3685] ^= v58;
FuzzerInjectionPoint(79);
        this.c = v74;
FuzzerInjectionPoint(80);
        this.a = 1137335585n;
FuzzerInjectionPoint(81);
    }
FuzzerInjectionPoint(82);
    new F77();
FuzzerInjectionPoint(83);
    new F77(C75, v74, v74);
FuzzerInjectionPoint(84);
}
FuzzerInjectionPoint(85);
class C93 {

}
FuzzerInjectionPoint(87);
try { C93.toString(); } catch (e) {}
FuzzerInjectionPoint(88);
const t87 = 8;
FuzzerInjectionPoint(89);
t87[1] = 8;
FuzzerInjectionPoint(90);
const v95 = [-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2];
FuzzerInjectionPoint(91);
let v97;
FuzzerInjectionPoint(92);
try { v97 = Int16Array.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(93);
v97 ?? v97;
FuzzerInjectionPoint(94);
const v99 = v95.constructor;
FuzzerInjectionPoint(95);
try { new v99(v53); } catch (e) {}
FuzzerInjectionPoint(96);
class C101 extends v99 {

}
FuzzerInjectionPoint(98);
try { new C101(); } catch (e) {}
FuzzerInjectionPoint(99);
try { v99(SharedArrayBuffer, v58); } catch (e) {}
FuzzerInjectionPoint(100);
v35 = 255;
FuzzerInjectionPoint(101);
try { Symbol.keyFor(3); } catch (e) {}
FuzzerInjectionPoint(102);
v36[Symbol.iterator] = v31;
FuzzerInjectionPoint(103);
/a(?!bbb|bb)c*/vgiy.exec(v54);
FuzzerInjectionPoint(104);
const v110 = {};
FuzzerInjectionPoint(105);
v110.f = v110;
FuzzerInjectionPoint(106);
const v111 = v110.m;
FuzzerInjectionPoint(107);
v111 ?? v111;
FuzzerInjectionPoint(108);
const v114 = BigInt64Array.length;
FuzzerInjectionPoint(109);
v114 % v114;