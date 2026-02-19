
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v5 = a2 ?? a2;
FuzzerInjectionPoint(4);
    const v6 = a2 % a2;
FuzzerInjectionPoint(5);
    const v7 = a2 >>> a2;
FuzzerInjectionPoint(6);
    try { v7(a2, v6); } catch (e) {}
FuzzerInjectionPoint(7);
    class C9 {

    }
FuzzerInjectionPoint(9);
    let v10;
FuzzerInjectionPoint(10);
    try { v10 = C9.toString(); } catch (e) {}
FuzzerInjectionPoint(11);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(12);
        const v16 = {};
FuzzerInjectionPoint(13);
        new Uint32Array(64);
FuzzerInjectionPoint(14);
        function f20(a21) {
FuzzerInjectionPoint(15);
            %OptimizeFunctionOnNextCall(f20);
FuzzerInjectionPoint(16);
            const v23 = new Int32Array();
FuzzerInjectionPoint(17);
            this.parseInt(v23);
FuzzerInjectionPoint(18);
            return 64;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        f20();
FuzzerInjectionPoint(21);
        f20(f20);
FuzzerInjectionPoint(22);
        v16.c = v16;
FuzzerInjectionPoint(23);
        const v28 = v16.constructor;
FuzzerInjectionPoint(24);
        const v32 = new Uint8ClampedArray(245);
FuzzerInjectionPoint(25);
        try { v32.includes("push", v0); } catch (e) {}
FuzzerInjectionPoint(26);
        const v34 = `bigint${v28}-2${v16}x4Mx${4294967296}Osvx`;
FuzzerInjectionPoint(27);
        try { v34.fixed(); } catch (e) {}
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    const v36 = f12(f1, v5, v10);
FuzzerInjectionPoint(30);
    const v38 = ("undefined").search("undefined");
FuzzerInjectionPoint(31);
    function f39(a40) {
FuzzerInjectionPoint(32);
        const v42 = [WeakSet];
FuzzerInjectionPoint(33);
        const v43 = { __proto__: v42 };
FuzzerInjectionPoint(34);
        v42.pop();
FuzzerInjectionPoint(35);
        return f39;
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    f39(f39());
FuzzerInjectionPoint(38);
    f12(a4, v38, v36 ?? v36);
FuzzerInjectionPoint(39);
    new Int32Array();
FuzzerInjectionPoint(40);
    const v52 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(46);
    v52.exports;
FuzzerInjectionPoint(47);
    try { Uint8Array(v6); } catch (e) {}
FuzzerInjectionPoint(48);
    for (let v55 = 0; v55 < 5; v55++) {
FuzzerInjectionPoint(49);
    }
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
f1();
FuzzerInjectionPoint(52);
f1();
FuzzerInjectionPoint(53);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(54);
f1();