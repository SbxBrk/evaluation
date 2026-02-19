
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.h = 9;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F0();
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);
/fZ/dvsgiy;
FuzzerInjectionPoint(9);
/5cIea[a]?/mudgy;
FuzzerInjectionPoint(10);
/a\b!cwvH[\0]/mdvsy;
FuzzerInjectionPoint(11);
/(abc)/vg;
FuzzerInjectionPoint(12);
/Fz(x)(x)(x)\3*/mvsgiy;
FuzzerInjectionPoint(13);
/[x\dz]/sgiy;
FuzzerInjectionPoint(14);
new Int8Array(7);
FuzzerInjectionPoint(15);
new BigInt64Array(64);
FuzzerInjectionPoint(16);
new Uint16Array(522);
FuzzerInjectionPoint(17);
const v23 = new Set();
FuzzerInjectionPoint(18);
function f24() {
FuzzerInjectionPoint(19);
    let [v25] = v23;
FuzzerInjectionPoint(20);
    const v26 = {};
FuzzerInjectionPoint(21);
    return f24;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v27 = f24();
FuzzerInjectionPoint(24);
v27();
FuzzerInjectionPoint(25);
const v29 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(26);
function f30(a31, a32) {
FuzzerInjectionPoint(27);
    %OptimizeFunctionOnNextCall(v27);
FuzzerInjectionPoint(28);
    v27();
FuzzerInjectionPoint(29);
    return a32;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
v29.toString = f30;
FuzzerInjectionPoint(32);
class C34 extends Set {

    [v29] = v29;

}