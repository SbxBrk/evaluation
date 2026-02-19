
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new Uint8ClampedArray(4);
FuzzerInjectionPoint(2);
new BigInt64Array(1000);
FuzzerInjectionPoint(3);
/\ud808\udf45*/mdvs;
FuzzerInjectionPoint(4);
v6.length = 140;
FuzzerInjectionPoint(5);
const v14 = new Int32Array(5);
FuzzerInjectionPoint(6);
new Float64Array(5);
FuzzerInjectionPoint(7);
function f17() {
FuzzerInjectionPoint(8);
    const v20 = { __proto__: "P" };
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f17[Symbol.search] = f17;
FuzzerInjectionPoint(11);
const v23 = [-5.725933889588806e+307,-365.12833680858887,NaN,-1.7976931348623157e+308];
FuzzerInjectionPoint(12);
[-116719.70005562599,-1000000000.0];
FuzzerInjectionPoint(13);
class C25 {

    128;

}
FuzzerInjectionPoint(16);
new C25(f17);
FuzzerInjectionPoint(17);
const v28 = new Float64Array();
FuzzerInjectionPoint(18);
const v32 = { __proto__: v23, f: f17, h: v23, e: Symbol };
FuzzerInjectionPoint(19);
let v33 = 536870889n + 64n;
FuzzerInjectionPoint(20);
const v34 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(21);
class C35 {

}
FuzzerInjectionPoint(23);
for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(24);
    const v36 = v34.toSpliced();
FuzzerInjectionPoint(25);
    function F37(a39, a40, a41) {
FuzzerInjectionPoint(26);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(27);
        const v42 = a41?.entries;
FuzzerInjectionPoint(28);
        try { new v42(Uint32Array, v33, 257, v42, v28); } catch (e) {}
FuzzerInjectionPoint(29);
        v14.entries();
FuzzerInjectionPoint(30);
        v33 = 64n;
FuzzerInjectionPoint(31);
        this.c = v36;
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    new F37();
FuzzerInjectionPoint(34);
    new F37(C35, v36);
FuzzerInjectionPoint(35);
    new Uint8Array(512);
FuzzerInjectionPoint(36);
    new Int16Array(129);
FuzzerInjectionPoint(37);
    new Float32Array(6);
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
class C56 extends C25 {

}
FuzzerInjectionPoint(41);
new C56();