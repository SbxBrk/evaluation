
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int16Array();
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
const v4 = {};
FuzzerInjectionPoint(5);
const v8 = new Uint32Array();
FuzzerInjectionPoint(6);
new BigInt64Array();
FuzzerInjectionPoint(7);
function f12() {
FuzzerInjectionPoint(8);
    return v8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
let v14 = undefined;
FuzzerInjectionPoint(11);
[v14,f12,...BigInt64Array] = f12();
FuzzerInjectionPoint(12);
const v16 = new Uint32Array();
FuzzerInjectionPoint(13);
v16[4294967296] = v16;
FuzzerInjectionPoint(14);
class C17 {

}

C17.prototype = C17;
FuzzerInjectionPoint(17);
for (let v18 = 0; v18 < 5; v18++) {
FuzzerInjectionPoint(18);
    "p" == "p";

}
FuzzerInjectionPoint(20);
1467691842n === 1467691842n;
FuzzerInjectionPoint(21);
[43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(22);
const v25 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(23);
class C26 {

}
FuzzerInjectionPoint(25);
const v27 = %WasmArray();
FuzzerInjectionPoint(26);
let v28 = 0;

for (let i = 0; i < 100; i++) {
FuzzerInjectionPoint(28);
    v28 < 9;
FuzzerInjectionPoint(29);
    let v31;

    try { v31 = v25.toSpliced(); } catch (e) {}
FuzzerInjectionPoint(31);
    let v33 = 36;
FuzzerInjectionPoint(32);
    v33++;
FuzzerInjectionPoint(33);
    function F35(a37, a38, a39) {
FuzzerInjectionPoint(34);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(35);
        this.c = v31;

    }
FuzzerInjectionPoint(37);
    v28++;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
class C41 {

}
FuzzerInjectionPoint(41);
class C42 {

}