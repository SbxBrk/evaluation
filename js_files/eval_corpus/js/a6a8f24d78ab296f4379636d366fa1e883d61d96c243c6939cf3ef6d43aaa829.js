
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C4 extends f0 {

    static [-12];

}
FuzzerInjectionPoint(6);
new C4(1000);
FuzzerInjectionPoint(7);
function f6() {
FuzzerInjectionPoint(8);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(9);
        const v14 = Array();
FuzzerInjectionPoint(10);
        v14[103] = -1000.0;
FuzzerInjectionPoint(11);
        class C15 {

        }
FuzzerInjectionPoint(13);
        const v16 = {};
FuzzerInjectionPoint(14);
        function f17() {
FuzzerInjectionPoint(15);
            class C18 {

            }
FuzzerInjectionPoint(17);
            for (let v19 = 0; v19 < 5; v19++) {
FuzzerInjectionPoint(18);
                const v20 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                    0x01, 0x00,

                ])));
FuzzerInjectionPoint(24);
                v20.constructor;
FuzzerInjectionPoint(25);
                this.Map;
FuzzerInjectionPoint(26);
                this.console.profile();
FuzzerInjectionPoint(27);
                function f26(a27, a28, a29) {
FuzzerInjectionPoint(28);
                    ([]).forEach();
FuzzerInjectionPoint(29);
                    return Map;
FuzzerInjectionPoint(30);
                }
FuzzerInjectionPoint(31);
                const v33 = v19 - v19;
FuzzerInjectionPoint(32);
                v33 << v33;
FuzzerInjectionPoint(33);
            }
FuzzerInjectionPoint(34);
        }
FuzzerInjectionPoint(35);
        const v35 = {};
FuzzerInjectionPoint(36);
        f17();
FuzzerInjectionPoint(37);
        f17();
FuzzerInjectionPoint(38);
        %OptimizeMaglevOnNextCall(f17);
FuzzerInjectionPoint(39);
        f17();
FuzzerInjectionPoint(40);
        try { v14.forEach(a11); } catch (e) {}
FuzzerInjectionPoint(41);
        v14[103] = -0.0;
FuzzerInjectionPoint(42);
        return f8;
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    const v42 = f8(f8, f8, f8());
FuzzerInjectionPoint(45);
    const v45 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(46);
    v45[0] = v45;
FuzzerInjectionPoint(47);
    let v47 = undefined;
FuzzerInjectionPoint(48);
    v47 = 1;
FuzzerInjectionPoint(49);
    v45[0] = v45;
FuzzerInjectionPoint(50);
    try { source(); } catch (e) {}
FuzzerInjectionPoint(51);
    function f50() {
FuzzerInjectionPoint(52);
        return v42;
FuzzerInjectionPoint(53);
    }
FuzzerInjectionPoint(54);
    %OptimizeMaglevOnNextCall(f50);
FuzzerInjectionPoint(55);
    return f8;
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
f6();
FuzzerInjectionPoint(58);
f6();