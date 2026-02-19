
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    #n(a3, a4) {
FuzzerInjectionPoint(3);
        super[a3];
FuzzerInjectionPoint(4);
        delete a3?.[this];
FuzzerInjectionPoint(5);
        return -536870912;
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
let v7;
FuzzerInjectionPoint(9);
try { v7 = C1(); } catch (e) {}
FuzzerInjectionPoint(10);
const v8 = v7?.constructor;
FuzzerInjectionPoint(11);
try { new v8(); } catch (e) {}
FuzzerInjectionPoint(12);
new C1();
FuzzerInjectionPoint(13);
const v11 = new C1();
FuzzerInjectionPoint(14);
const v12 = v11.constructor;
FuzzerInjectionPoint(15);
new v12();
FuzzerInjectionPoint(16);
const v16 = new BigInt64Array();
FuzzerInjectionPoint(17);
try { v16.slice(v12); } catch (e) {}
FuzzerInjectionPoint(18);
new BigInt64Array();
FuzzerInjectionPoint(19);
new Int8Array();
FuzzerInjectionPoint(20);
const v23 = new Int8Array();
FuzzerInjectionPoint(21);
v23 ?? v23;
FuzzerInjectionPoint(22);
new Int8Array(9);
FuzzerInjectionPoint(23);
Float64Array.d = Float64Array;
FuzzerInjectionPoint(24);
const v27 = new Float64Array();
FuzzerInjectionPoint(25);
-2478;
FuzzerInjectionPoint(26);
let v31 = 257;
FuzzerInjectionPoint(27);
const v32 = v31--;
FuzzerInjectionPoint(28);
v32 - v32;
FuzzerInjectionPoint(29);
v31 !== v31;
FuzzerInjectionPoint(30);
Uint32Array.prototype = Uint32Array;
FuzzerInjectionPoint(31);
new Uint32Array();
FuzzerInjectionPoint(32);
const v39 = ([3.304732527738121,0.4877264063496559,1000000.0,4.823372383858803,606234.7872324677,-2.0,0.7859162287329075,NaN]).toSpliced()?.shift;
FuzzerInjectionPoint(33);
try { new v39(); } catch (e) {}
FuzzerInjectionPoint(34);
[-5.247871027381583,0.5122999688958234,0.0,0.263746856067291];
FuzzerInjectionPoint(35);
const v42 = [1000000.0,-1000.0,7.704017034740125e+307,-0.0,-678398.9744410997,619617.7044031247];
FuzzerInjectionPoint(36);
v42[3] = v42;
FuzzerInjectionPoint(37);
const v43 = [-2147483649,341926594,5];
FuzzerInjectionPoint(38);
let v44;
FuzzerInjectionPoint(39);
try { v44 = v43.flat(); } catch (e) {}
FuzzerInjectionPoint(40);
try { v44.findLast(); } catch (e) {}
FuzzerInjectionPoint(41);
([-2,-35837,12198,-632419548,1481344592,1073741824,1000,8,-36503,-1]).flat();
FuzzerInjectionPoint(42);
const v48 = [65537,5115,2147483647,64,-256,-9223372036854775807,-268435456,0];
FuzzerInjectionPoint(43);
v48 ?? v48;
FuzzerInjectionPoint(44);
let v50 = 536870889n;
FuzzerInjectionPoint(45);
v50--;
FuzzerInjectionPoint(46);
const v52 = v50 + v50;
FuzzerInjectionPoint(47);
const v55 = [43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(48);
try { v55.slice(2, v42); } catch (e) {}
FuzzerInjectionPoint(49);
const v57 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(50);
class C58 {

}
FuzzerInjectionPoint(52);
C58.prototype = C58;
FuzzerInjectionPoint(53);
C58[2981] = C58;
FuzzerInjectionPoint(54);
const v59 = %WasmArray();
FuzzerInjectionPoint(55);
let v60 = 0;
FuzzerInjectionPoint(56);
const v61 = v60 >> v60;
FuzzerInjectionPoint(57);
v61 - v61;
FuzzerInjectionPoint(58);
for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(59);
    const v63 = v57.toSpliced();
FuzzerInjectionPoint(60);
    v63[5];
FuzzerInjectionPoint(61);
    let v66 = 36;
FuzzerInjectionPoint(62);
    v66--;
FuzzerInjectionPoint(63);
    function F68(a70, a71, a72) {
FuzzerInjectionPoint(64);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(65);
        const v73 = this?.__defineSetter__;
FuzzerInjectionPoint(66);
        try { new v73(F68, F68); } catch (e) {}
FuzzerInjectionPoint(67);
        try { new a70(v66, a71, v48); } catch (e) {}
FuzzerInjectionPoint(68);
        a71 ^ a71;
FuzzerInjectionPoint(69);
        a72[3] = a72;
FuzzerInjectionPoint(70);
        a71 ?? a71;
FuzzerInjectionPoint(71);
        const v78 = a72?.entries;
FuzzerInjectionPoint(72);
        try { v78.apply(v78, v78); } catch (e) {}
FuzzerInjectionPoint(73);
        try { new v78(Uint32Array, v52, v31, v78, v27); } catch (e) {}
FuzzerInjectionPoint(74);
        this.c = Array;
FuzzerInjectionPoint(75);
        this.c = v63;
FuzzerInjectionPoint(76);
        this.a = 1137335585n;
FuzzerInjectionPoint(77);
    }
FuzzerInjectionPoint(78);
    new F68(F68, 4294967295n, v63);
FuzzerInjectionPoint(79);
    new F68(C58, v63, v57);
FuzzerInjectionPoint(80);
    -(v60++);
FuzzerInjectionPoint(81);
}