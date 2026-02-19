
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int8Array(10);
FuzzerInjectionPoint(2);
new Float32Array(95);
FuzzerInjectionPoint(3);
function f12(a13) {
FuzzerInjectionPoint(4);
    const v17 = {

        [-4294967295](a15) {
FuzzerInjectionPoint(6);
        },

        get b() {
FuzzerInjectionPoint(8);
            return a13;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    function f18() {
FuzzerInjectionPoint(12);
        return -4294967295;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    function f19(a20) {
FuzzerInjectionPoint(15);
        return a20 = a13;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    Object.defineProperty(v17, 65536, { enumerable: true, get: f18, set: f19 });
FuzzerInjectionPoint(18);
    class C21 {

    }
FuzzerInjectionPoint(20);
    function f22() {
FuzzerInjectionPoint(21);
        let v24;
FuzzerInjectionPoint(22);
        try { v24 = new Float64Array(); } catch (e) {}
FuzzerInjectionPoint(23);
        function f25() {
FuzzerInjectionPoint(24);
            for (let v27 = 0; v27 < 5; v27++) {
FuzzerInjectionPoint(25);
                const v28 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                    0x01, 0x00,

                ])));
FuzzerInjectionPoint(31);
                v24[197] *= -163530867;
FuzzerInjectionPoint(32);
            }
FuzzerInjectionPoint(33);
        }
FuzzerInjectionPoint(34);
        f25();
FuzzerInjectionPoint(35);
        %OptimizeMaglevOnNextCall(f25);
FuzzerInjectionPoint(36);
        f25();
FuzzerInjectionPoint(37);
        const v40 = {

            o(a35, a36) {
FuzzerInjectionPoint(39);
            },

            __proto__: "resizable",

            ..."resizable",

            [f22](a38, a39) {
FuzzerInjectionPoint(43);
            },

            e: -6,

        };
FuzzerInjectionPoint(46);
    }
FuzzerInjectionPoint(47);
    f22();
FuzzerInjectionPoint(48);
    f22[f22] = [-3.0,-3.0,9.979479837405005,291.39304012444336,-5.0,-4.0,-509.97514388984877,-3.0,0.9960639624260388];
FuzzerInjectionPoint(49);
    return 5;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
const v43 = f12();
FuzzerInjectionPoint(52);
f12(v43);
FuzzerInjectionPoint(53);
%OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(54);
f12(v43);