
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigUint64Array();
FuzzerInjectionPoint(2);
new BigInt64Array(1451);
FuzzerInjectionPoint(3);
new BigUint64Array();
FuzzerInjectionPoint(4);
let v11 = 749012104;
FuzzerInjectionPoint(5);
class C14 {

}
FuzzerInjectionPoint(7);
const v15 = new C14();
FuzzerInjectionPoint(8);
const v16 = new C14();
FuzzerInjectionPoint(9);
const v17 = new C14();
FuzzerInjectionPoint(10);
function F21(a23, a24, a25, a26) {
FuzzerInjectionPoint(11);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
    const v27 = this.constructor;
FuzzerInjectionPoint(13);
    try { new v27(this, this, v17, v16); } catch (e) {}
FuzzerInjectionPoint(14);
    a26?.constructor;
FuzzerInjectionPoint(15);
    this.f = a25;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v30 = new F21(51102n, 51102n, 51102n, v16);
FuzzerInjectionPoint(18);
new F21(16205n, v11);
FuzzerInjectionPoint(19);
new F21(141949955n, v30, 141949955n, C14);
FuzzerInjectionPoint(20);
/[\cz](x)(x)(x)\2/u;
FuzzerInjectionPoint(21);
256n / 256n;
FuzzerInjectionPoint(22);
new BigInt64Array(3);
FuzzerInjectionPoint(23);
0 & 0;
FuzzerInjectionPoint(24);
Int8Array ?? Int8Array;
FuzzerInjectionPoint(25);
let {"e":v45,"g":v46,"h":v47,...v48} = C14;
FuzzerInjectionPoint(26);
Int8Array[v15] = v45;
FuzzerInjectionPoint(27);
++v11;
FuzzerInjectionPoint(28);
Math.log10(v11);
FuzzerInjectionPoint(29);
[-1.0,-2.2250738585072014e-308,2.2250738585072014e-308,1e-15,-2.2250738585072014e-308,0.4782094134938567,4.0];
FuzzerInjectionPoint(30);
[1000000000.0,-3.0,-0.0,-1e-15,2.220446049250313e-16,1e-15,877048.4718946121];
FuzzerInjectionPoint(31);
[2.220446049250313e-16,4.0,-7.889063305485911e+307];
FuzzerInjectionPoint(32);
class C58 {

    #toString(a60, a61) {
FuzzerInjectionPoint(34);
        let v62 = WebAssembly.JSTag;
FuzzerInjectionPoint(35);
        a60.toString = C58;
FuzzerInjectionPoint(36);
        return v62;
FuzzerInjectionPoint(37);
    }

}
FuzzerInjectionPoint(39);
C58.prototype = C58;