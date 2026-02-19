
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(10);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(11);
    BigUint64Array[185];
FuzzerInjectionPoint(12);
    const v11 = new Int16Array();
FuzzerInjectionPoint(13);
    v3[4] = v11;
FuzzerInjectionPoint(14);
    (897.0615996286863)[f2];
FuzzerInjectionPoint(15);
    const v13 = [-6808,9007199254740992,2147483648,-7109,128,1052971967,1401542916];
FuzzerInjectionPoint(16);
    class C14 {

        static n(a16, a17) {
FuzzerInjectionPoint(18);
            a17(v13);
FuzzerInjectionPoint(19);
        }

    }
FuzzerInjectionPoint(21);
    for (let v19 = 0; v19 < 5; v19++) {
FuzzerInjectionPoint(22);
        v1["p"] = v19;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    const v21 = /abc?/musg;
FuzzerInjectionPoint(25);
    const v22 = /W/dsgi;
FuzzerInjectionPoint(26);
    const v23 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(27);
    function f24(a25, a26) {
FuzzerInjectionPoint(28);
        const v30 = {

            valueOf(a28, a29) {
FuzzerInjectionPoint(30);
            },

            105: a25,

        };
FuzzerInjectionPoint(33);
        const t36 = v30.constructor;
FuzzerInjectionPoint(34);
        t36();
FuzzerInjectionPoint(35);
        function F33(a35, a36, a37) {
FuzzerInjectionPoint(36);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(37);
            a36.g = a36;
FuzzerInjectionPoint(38);
        }
FuzzerInjectionPoint(39);
        const v38 = new F33(v22, v22);
FuzzerInjectionPoint(40);
        const t43 = v38.constructor;
FuzzerInjectionPoint(41);
        new t43(v30, v30);
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
    f24(v21, f24);
FuzzerInjectionPoint(44);
    f24(v23);
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
f5();
FuzzerInjectionPoint(47);
f5();
FuzzerInjectionPoint(48);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(49);
f5();