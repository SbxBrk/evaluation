
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    new Float32Array(256);
FuzzerInjectionPoint(4);
    const v7 = new Uint16Array(2338);
FuzzerInjectionPoint(5);
    v7.buffer;
FuzzerInjectionPoint(6);
    this.e = -1004396152;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v10 = new F0();
FuzzerInjectionPoint(9);
const v11 = new F0();
FuzzerInjectionPoint(10);
v11.flags;
FuzzerInjectionPoint(11);
function F14(a16, a17) {
FuzzerInjectionPoint(12);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
    a17[0];
FuzzerInjectionPoint(14);
    this.g = Map;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v19 = new F0();
FuzzerInjectionPoint(17);
function F26(a28, a29, a30) {
FuzzerInjectionPoint(18);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
    this.d = 255n;
FuzzerInjectionPoint(20);
    this.e = F0;
FuzzerInjectionPoint(21);
    this.a = 255n;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
new F26(v19, 127n, v19);
FuzzerInjectionPoint(24);
new F26(v11, -1966395118n, v11);
FuzzerInjectionPoint(25);
new F26(v11, -42478n, v10);
FuzzerInjectionPoint(26);
new Array(1073);
FuzzerInjectionPoint(27);
function F40(a42, a43) {
FuzzerInjectionPoint(28);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(29);
    const v44 = this.constructor;
FuzzerInjectionPoint(30);
    try { new v44(a43); } catch (e) {}
FuzzerInjectionPoint(31);
    this.c = a43;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
class C46 extends F40 {

    7;

}
FuzzerInjectionPoint(36);
function f47(a48) {
FuzzerInjectionPoint(37);
    function F49(a51, a52, a53) {
FuzzerInjectionPoint(38);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    F49--;
FuzzerInjectionPoint(41);
    const v57 = Array(122);
FuzzerInjectionPoint(42);
    v57.concat(v57);
FuzzerInjectionPoint(43);
    a48.toString = Array;
FuzzerInjectionPoint(44);
    return a48.toString();
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
f47(Uint8Array);
FuzzerInjectionPoint(47);
f47(f47);
FuzzerInjectionPoint(48);
%OptimizeFunctionOnNextCall(f47);
FuzzerInjectionPoint(49);
f47(1024);