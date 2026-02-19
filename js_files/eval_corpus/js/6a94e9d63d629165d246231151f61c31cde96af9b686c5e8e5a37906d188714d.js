
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-2147483649,341926594,5];
FuzzerInjectionPoint(2);
[-2,-35837,12198,-632419548,1481344592,1073741824,1000,8,-36503,-1];
FuzzerInjectionPoint(3);
const v2 = [65537,5115,2147483647,64,-256,-9223372036854775807,-268435456,0];
FuzzerInjectionPoint(4);
const v6 = [536870912,1979792005,-1024];
FuzzerInjectionPoint(5);
const v7 = [43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(6);
const v8 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(7);
class C9 {

    2981 = v7;

    static #o(a11, a12, a13, a14) {
FuzzerInjectionPoint(10);
        for (let v15 = 0; v15 < 32; v15++) {
FuzzerInjectionPoint(11);
            v6["p" + v15] = v15;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        return v2;
FuzzerInjectionPoint(14);
    }

    9 = 4294967295n;

    static 9 = v8;

    static 6 = v2;

}
FuzzerInjectionPoint(19);
const v18 = new C9();
FuzzerInjectionPoint(20);
new C9();
FuzzerInjectionPoint(21);
const v20 = new C9();
FuzzerInjectionPoint(22);
const v21 = %WasmArray();
FuzzerInjectionPoint(23);
let v22 = 0;
FuzzerInjectionPoint(24);
while (v22 < 9) {
FuzzerInjectionPoint(25);
    let v25;
FuzzerInjectionPoint(26);
    try { v25 = v8.toSpliced(v18, ...v7, ...4294967295n, v21); } catch (e) {}
FuzzerInjectionPoint(27);
    new Array(36);
FuzzerInjectionPoint(28);
    function F29(a31, a32, a33) {
FuzzerInjectionPoint(29);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(30);
        this.c = v25;
FuzzerInjectionPoint(31);
        this.a = 1137335585n;
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    const v34 = new F29(Array, v25, v8);
FuzzerInjectionPoint(34);
    new F29(v34, 4294967295n, v25);
FuzzerInjectionPoint(35);
    new F29(v20, v25, v8);
FuzzerInjectionPoint(36);
    v22++;
FuzzerInjectionPoint(37);
}