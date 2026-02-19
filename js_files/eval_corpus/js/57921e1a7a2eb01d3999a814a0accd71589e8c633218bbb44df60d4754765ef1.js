
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new F0();
FuzzerInjectionPoint(5);
const v4 = new F0();
FuzzerInjectionPoint(6);
/(x)(x)(x)\3*/msg;
FuzzerInjectionPoint(7);
/(a\1)/mviy;
FuzzerInjectionPoint(8);
[0.0];
FuzzerInjectionPoint(9);
const v13 = new ArrayBuffer();
FuzzerInjectionPoint(10);
new DataView(v13);
FuzzerInjectionPoint(11);
let v17 = undefined;
FuzzerInjectionPoint(12);
const v28 = {

    f: undefined,

    a: -2147483647,

    [F0]: undefined,

    valueOf(a19, a20, a21) {
FuzzerInjectionPoint(17);
        function f22(a23) {
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        class C24 extends f22 {

            8 = v4;

            toString(a26, a27) {
FuzzerInjectionPoint(22);
            }

            static #a = -2147483647;

        }
FuzzerInjectionPoint(25);
        v17 = a20;
FuzzerInjectionPoint(26);
    },

};
FuzzerInjectionPoint(28);
function f29() {
FuzzerInjectionPoint(29);
    ([11,-46062,11,8402]).next();
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
function f32(a33, a34, a35) {
FuzzerInjectionPoint(32);
    Array();
FuzzerInjectionPoint(33);
    const v42 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

        0x01, 0x60, 0x00, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

        0x05, 0x06, 0x01, 0x01, 0x01, 0x8C, 0x98, 0x03, 0x0D, 0x03,

        0x01, 0x00, 0x00, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09,

        0x01, 0x00, 0x0A, 0x01, 0x00,

    ])));
FuzzerInjectionPoint(40);
    Math.cos();
FuzzerInjectionPoint(41);
    Math.log1p();
FuzzerInjectionPoint(42);
    11 || f32;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
f32();
FuzzerInjectionPoint(45);
f32();
FuzzerInjectionPoint(46);
function f53(a54, a55) {
FuzzerInjectionPoint(47);
    const v56 = ("0").__proto__;
FuzzerInjectionPoint(48);
    v56 != ArrayBuffer;
FuzzerInjectionPoint(49);
    v4.f;
FuzzerInjectionPoint(50);
    function f59() {
FuzzerInjectionPoint(51);
        return 0;
FuzzerInjectionPoint(52);
    }
FuzzerInjectionPoint(53);
    "string" + v56;
FuzzerInjectionPoint(54);
    return a55;
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
f53();
FuzzerInjectionPoint(57);
f53();
FuzzerInjectionPoint(58);
%OptimizeMaglevOnNextCall(f53);
FuzzerInjectionPoint(59);
f53();