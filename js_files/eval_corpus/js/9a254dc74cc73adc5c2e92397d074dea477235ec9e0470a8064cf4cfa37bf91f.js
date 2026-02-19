
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
64 >>> 64;
FuzzerInjectionPoint(2);
new Int8Array(64);
FuzzerInjectionPoint(3);
function f7(a8, a9) {
FuzzerInjectionPoint(4);
    a9?.trimRight;
FuzzerInjectionPoint(5);
    function f11(a12, a13) {
FuzzerInjectionPoint(6);
        try { new a13(1000); } catch (e) {}
FuzzerInjectionPoint(7);
        return a12;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v16 = new Promise(f11);
FuzzerInjectionPoint(10);
    v16.finally("toString", f7);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v18 = f7("toString");
FuzzerInjectionPoint(13);
f7(v18, v18);
FuzzerInjectionPoint(14);
1835796081n ^ 1835796081n;
FuzzerInjectionPoint(15);
[-0.0,0.0,4.829272955552737,1.603051213196659e+308,-909712.2705487906,-142.38562951924666,-889.4083225239904,-2.2250738585072014e-308,4.44592227422506,0.6429142893038315];
FuzzerInjectionPoint(16);
[-2.739832643431569e+307];
FuzzerInjectionPoint(17);
class C24 {

}
FuzzerInjectionPoint(19);
new C24();
FuzzerInjectionPoint(20);
function f26() {
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
class C27 extends f26 {

    2588481671;

}
FuzzerInjectionPoint(25);
C27.prototype = C27;
FuzzerInjectionPoint(26);
new C24();
FuzzerInjectionPoint(27);
function f31(a32, a33, a34) {
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f31(f31, f31, f31);
FuzzerInjectionPoint(30);
function f38() {
FuzzerInjectionPoint(31);
    this.console.context().count.caller;
FuzzerInjectionPoint(32);
    function f45(a46, a47) {
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    512 - 512;
FuzzerInjectionPoint(35);
    for (let v50 = 0; v50 < 5; v50++) {
FuzzerInjectionPoint(36);
        function f52() {
FuzzerInjectionPoint(37);
        }
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
f38();
FuzzerInjectionPoint(41);
f38();
FuzzerInjectionPoint(42);
function f55(a56, a57) {
FuzzerInjectionPoint(43);
    return f55;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
function f58() {
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
%OptimizeMaglevOnNextCall(f58);
FuzzerInjectionPoint(48);
%OptimizeMaglevOnNextCall(f38);
FuzzerInjectionPoint(49);
f38();