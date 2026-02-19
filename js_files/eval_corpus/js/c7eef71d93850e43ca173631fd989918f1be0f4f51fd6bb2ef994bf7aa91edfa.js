
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [0.47449828759740453];
FuzzerInjectionPoint(2);
new BigInt64Array();
FuzzerInjectionPoint(3);
const v5 = {};
FuzzerInjectionPoint(4);
function f6(a7, a8) {
FuzzerInjectionPoint(5);
    return a7;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Math.expm1();
FuzzerInjectionPoint(8);
function F12(a14, a15, a16) {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f18() {
FuzzerInjectionPoint(12);
    for (let v19 = 0; v19 < 5; v19++) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v22 = /abc?/musg;
FuzzerInjectionPoint(16);
const v23 = /W/dsgi;
FuzzerInjectionPoint(17);
const v24 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(18);
function f25(a26, a27) {
FuzzerInjectionPoint(19);
    a26.flags;
FuzzerInjectionPoint(20);
    const v36 = {

        ...BigInt64Array,

        maxByteLength: -65536,

        maxByteLength: 2135,

        ...a26,

        type: "-2",

        __proto__: v1,

        p(a30, a31) {
FuzzerInjectionPoint(28);
            let v32 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(29);
            return v32;
FuzzerInjectionPoint(30);
        },

        105: a26,

        p(a34) {
FuzzerInjectionPoint(33);
            super.d ||= a34;
FuzzerInjectionPoint(34);
            const v35 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));
FuzzerInjectionPoint(40);
        },

    };
FuzzerInjectionPoint(42);
    v36[105];
FuzzerInjectionPoint(43);
    function F38(a40, a41, a42) {
FuzzerInjectionPoint(44);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    eval();
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
f25(v23, v23);
FuzzerInjectionPoint(49);
f25(v22.__proto__, f25);
FuzzerInjectionPoint(50);
%OptimizeMaglevOnNextCall(f25);
FuzzerInjectionPoint(51);
f25(v24, v22);