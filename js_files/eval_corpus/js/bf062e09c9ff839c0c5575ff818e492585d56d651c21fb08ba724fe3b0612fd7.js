
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = [257,257,9007199254740990,-44921,-128,-1583088825,1000,-36072,16,-36434];
FuzzerInjectionPoint(2);
v4[257] = "-2";
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    v4[257];
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = [0.7203231054980466,0.0,0.30565775390005023,-5.0,-5.0];
FuzzerInjectionPoint(7);
const v8 = [0.3245795695367565,-0.0,3.0,1.192800424474539e+307];
FuzzerInjectionPoint(8);
const v9 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(14);
const v10 = v9.exports;
FuzzerInjectionPoint(15);
const v13 = new Uint16Array();
FuzzerInjectionPoint(16);
const v16 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(17);
function f17(a18, a19) {
FuzzerInjectionPoint(18);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(19);
    f5();
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
v16.toString = f17;
FuzzerInjectionPoint(22);
class C21 extends Set {

    [v16] = v16;

}
FuzzerInjectionPoint(25);
new Int8Array(13215299, v7, 10);
FuzzerInjectionPoint(26);
v8[10] = Float64Array;
FuzzerInjectionPoint(27);
function F25() {
FuzzerInjectionPoint(28);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(29);
    function f29(a30, a31, a32) {
FuzzerInjectionPoint(30);
        return BigInt64Array;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    %OptimizeFunctionOnNextCall(f29);
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
new F25();
FuzzerInjectionPoint(35);
v10 ?? v13;
FuzzerInjectionPoint(36);
class C39 {

}
FuzzerInjectionPoint(38);
class C40 extends C39 {

}
FuzzerInjectionPoint(40);
new C40();
FuzzerInjectionPoint(41);
function f42() {
FuzzerInjectionPoint(42);
    const v62 = {

        m(a46, a47) {
FuzzerInjectionPoint(44);
            const v48 = this[83.05891337575599];
FuzzerInjectionPoint(45);
            v48 ?? v48;
FuzzerInjectionPoint(46);
            gc({ type: "minor" });
FuzzerInjectionPoint(47);
            const v55 = a47 === "boolean";
FuzzerInjectionPoint(48);
            v55 && v55;
FuzzerInjectionPoint(49);
            class C60 extends Uint32Array {

            }
FuzzerInjectionPoint(51);
            const t7 = {};
FuzzerInjectionPoint(52);
            t7.e = "boolean";
FuzzerInjectionPoint(53);
        },

    };
FuzzerInjectionPoint(55);
    v62.m();
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
f42();
FuzzerInjectionPoint(58);
class C66 extends WeakSet {

    [v16] = v16;

}
FuzzerInjectionPoint(61);
C66.e = C66;