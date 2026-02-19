
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [];
FuzzerInjectionPoint(2);
class C1 {

    static a = v0;

    static n() {
FuzzerInjectionPoint(5);
        let v4 = -9007199254740991;
FuzzerInjectionPoint(6);
        const v6 = --v0;
FuzzerInjectionPoint(7);
        const v7 = v6 & v6;
FuzzerInjectionPoint(8);
        ++v4;
FuzzerInjectionPoint(9);
        Math.cosh(438.1552390219481);
FuzzerInjectionPoint(10);
        let v10 = v7 >>> v6;
FuzzerInjectionPoint(11);
        --v10;
FuzzerInjectionPoint(12);
        return v6;
FuzzerInjectionPoint(13);
    }

    #c = v0;

    static #e;

}
FuzzerInjectionPoint(17);
const v12 = new C1();
FuzzerInjectionPoint(18);
const v13 = new C1();
FuzzerInjectionPoint(19);
const v14 = new C1();
FuzzerInjectionPoint(20);
const v15 = v14?.constructor;
FuzzerInjectionPoint(21);
let v16;
FuzzerInjectionPoint(22);
try { v16 = new v15(); } catch (e) {}
FuzzerInjectionPoint(23);
const v17 = v16?.constructor;
FuzzerInjectionPoint(24);
try { new v17(); } catch (e) {}
FuzzerInjectionPoint(25);
[v0,v13,v0,v12];
FuzzerInjectionPoint(26);
const v20 = [C1,v12];
FuzzerInjectionPoint(27);
try { v20.copyWithin(v15, v13); } catch (e) {}
FuzzerInjectionPoint(28);
const v22 = [v14,C1,v20,v14,v20];
FuzzerInjectionPoint(29);
try { v22.reduceRight(C1); } catch (e) {}
FuzzerInjectionPoint(30);
const v24 = [0.350745669982821,168929.52289274964,5.1221971516848885,2.2250738585072014e-308,376.75458165830196,1e-15,8.035815411370697e+307];
FuzzerInjectionPoint(31);
const v25 = [1000000.0,-9.481509596879645,2.0,-527349.7336082611,-1e-15,2.2250738585072014e-308,-520937.3490703404,-2.0];
FuzzerInjectionPoint(32);
try { v25.concat(v20); } catch (e) {}
FuzzerInjectionPoint(33);
v25[7] = v25;
FuzzerInjectionPoint(34);
[633.7390583475662,-1000000000.0,5.0,1000.0,0.34334659269637513,1e-15];
FuzzerInjectionPoint(35);
Uint32Array.BYTES_PER_ELEMENT = Uint32Array;
FuzzerInjectionPoint(36);
const v30 = new Uint32Array(258);
FuzzerInjectionPoint(37);
const v31 = v30?.constructor;
FuzzerInjectionPoint(38);
let v32;
FuzzerInjectionPoint(39);
try { v32 = new v31(v24, v0, v24); } catch (e) {}
FuzzerInjectionPoint(40);
try { v32.indexOf(Uint32Array); } catch (e) {}
FuzzerInjectionPoint(41);
new Uint8ClampedArray(3278);
FuzzerInjectionPoint(42);
class C38 extends Uint16Array {

}
FuzzerInjectionPoint(44);
const v39 = {};