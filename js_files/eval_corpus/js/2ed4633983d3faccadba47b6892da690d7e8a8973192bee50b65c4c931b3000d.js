
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    #n(a3, a4) {
FuzzerInjectionPoint(3);
        super[a3];
FuzzerInjectionPoint(4);
        delete a3[this];
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
new C1();
FuzzerInjectionPoint(8);
const t7 = C1.constructor;
FuzzerInjectionPoint(9);
new t7();
FuzzerInjectionPoint(10);
new BigInt64Array(2);
FuzzerInjectionPoint(11);
new BigInt64Array();
FuzzerInjectionPoint(12);
9 - 9;
FuzzerInjectionPoint(13);
Int8Array?.constructor;
FuzzerInjectionPoint(14);
const v21 = new Float64Array();
FuzzerInjectionPoint(15);
257 !== 257;
FuzzerInjectionPoint(16);
new Uint32Array();
FuzzerInjectionPoint(17);
[1000000.0,-1000.0,7.704017034740125e+307,-0.0,-678398.9744410997,619617.7044031247];
FuzzerInjectionPoint(18);
const v28 = [65537,5115,2147483647,64,-256,-9223372036854775807,-268435456,0];
FuzzerInjectionPoint(19);
let v29;
FuzzerInjectionPoint(20);
try { v29 = v28.forEach(); } catch (e) {}
FuzzerInjectionPoint(21);
const v31 = 536870889n + 536870889n;
FuzzerInjectionPoint(22);
[43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(23);
const v35 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(24);
class C36 {

}
FuzzerInjectionPoint(26);
try { C36(); } catch (e) {}
FuzzerInjectionPoint(27);
0 >> 0;
FuzzerInjectionPoint(28);
for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(29);
    0 < 9;
FuzzerInjectionPoint(30);
    let v42;
FuzzerInjectionPoint(31);
    try { v42 = v35.toSpliced(); } catch (e) {}
FuzzerInjectionPoint(32);
    v42[5];
FuzzerInjectionPoint(33);
    let v45 = 36;
FuzzerInjectionPoint(34);
    v45--;
FuzzerInjectionPoint(35);
    function F47(a49, a50, a51) {
FuzzerInjectionPoint(36);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(37);
        try { new a49(v45, a50, v29); } catch (e) {}
FuzzerInjectionPoint(38);
        a50 ^ a50;
FuzzerInjectionPoint(39);
        a51[3] = a51;
FuzzerInjectionPoint(40);
        a50 ?? a50;
FuzzerInjectionPoint(41);
        const v55 = a51?.entries;
FuzzerInjectionPoint(42);
        try { new v55(Uint32Array, v31, 257, v55, v21); } catch (e) {}
FuzzerInjectionPoint(43);
        this.c = Array;
FuzzerInjectionPoint(44);
        this.c = v42;
FuzzerInjectionPoint(45);
        this.a = 1137335585n;
FuzzerInjectionPoint(46);
    }
FuzzerInjectionPoint(47);
    new F47(F47, 4294967295n, v42);
FuzzerInjectionPoint(48);
    new F47(C36, v42, v35);
FuzzerInjectionPoint(49);
}