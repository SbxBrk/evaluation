
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
f0();
FuzzerInjectionPoint(4);
function F2(a4) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C5 extends f0 {

}
FuzzerInjectionPoint(9);
C5[512];
FuzzerInjectionPoint(10);
new F2(F2);
FuzzerInjectionPoint(11);
function f8() {
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f9() {
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f9.arguments = f9;
FuzzerInjectionPoint(16);
f8.toString();
FuzzerInjectionPoint(17);
const v15 = [1000000.0,-1000.0,7.704017034740125e+307,-0.0,-678398.9744410997,619617.7044031247];
FuzzerInjectionPoint(18);
v15.splice(-54679);
FuzzerInjectionPoint(19);
v15[3] = v15;
FuzzerInjectionPoint(20);
const v18 = 536870889n + 536870889n;
FuzzerInjectionPoint(21);
[43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(22);
const v21 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(23);
class C22 {

}
FuzzerInjectionPoint(25);
let v23 = 0;
FuzzerInjectionPoint(26);
for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(27);
    function F25(a27, a28, a29) {
FuzzerInjectionPoint(28);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(29);
        const v30 = a27?.constructor;
FuzzerInjectionPoint(30);
        try { new v30(v23); } catch (e) {}
FuzzerInjectionPoint(31);
        a28 ?? a28;
FuzzerInjectionPoint(32);
        const v33 = a29?.entries;
FuzzerInjectionPoint(33);
        try { v33(); } catch (e) {}
FuzzerInjectionPoint(34);
        try { v33(Uint32Array, v18, 257, v33, Float64Array); } catch (e) {}
FuzzerInjectionPoint(35);
        this.c = v21;
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    new F25(F25, 4294967295n, v21);
FuzzerInjectionPoint(38);
    new F25(C22);
FuzzerInjectionPoint(39);
    v23++;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
const v39 = {};
FuzzerInjectionPoint(42);
function f40(a41, a42, a43, a44) {
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
f40.e = f40;
FuzzerInjectionPoint(45);
const v46 = Array();
FuzzerInjectionPoint(46);
let v47 = undefined;
FuzzerInjectionPoint(47);
v46[1] = v46;
FuzzerInjectionPoint(48);
(v47 = { __proto__: v46 }).fill();