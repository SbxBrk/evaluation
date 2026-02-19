
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        const v51 = {

            p(a7, a8) {
FuzzerInjectionPoint(5);
                const v9 = a8 * a8;
FuzzerInjectionPoint(6);
                const v12 = Array(Array);
FuzzerInjectionPoint(7);
                const v14 = constructor(v9, 16);
FuzzerInjectionPoint(8);
                const v15 = v14.SyntaxError;
FuzzerInjectionPoint(9);
                v15(v12);
FuzzerInjectionPoint(10);
                const v17 = v14.load;
FuzzerInjectionPoint(11);
                v17();
FuzzerInjectionPoint(12);
                v17();
FuzzerInjectionPoint(13);
                const v21 = new Int16Array(16);
FuzzerInjectionPoint(14);
                v21[11];
FuzzerInjectionPoint(15);
                new Uint8ClampedArray(5);
FuzzerInjectionPoint(16);
                new Float64Array(257);
FuzzerInjectionPoint(17);
                const v30 = new Map();
FuzzerInjectionPoint(18);
                const v31 = [-2.220446049250313e-16,-328008.1676476556,-212.8911012205623];
FuzzerInjectionPoint(19);
                const v32 = [NaN,-3.0,-1.143343872895207e+308,-2.0,-78584.51956047688,6.2218945322514365,-203.0976612475954,0.0];
FuzzerInjectionPoint(20);
                try { v32.flat(16); } catch (e) {}
FuzzerInjectionPoint(21);
                const v34 = [-3.0,-3.0,9.979479837405005,291.39304012444336,-5.0,-4.0,-509.97514388984877,-3.0,0.9960639624260388];
FuzzerInjectionPoint(22);
                0 < 0;
FuzzerInjectionPoint(23);
                const v37 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                    0x01, 0x00,

                ])));
FuzzerInjectionPoint(29);
                class C38 {

                }
FuzzerInjectionPoint(31);
                super.h = 0;
FuzzerInjectionPoint(32);
                try { Symbol.keyFor(v30); } catch (e) {}
FuzzerInjectionPoint(33);
                new C38(Array, v34);
FuzzerInjectionPoint(34);
                new C38(v31);
FuzzerInjectionPoint(35);
                const v43 = constructor(Array, constructor, 16);
FuzzerInjectionPoint(36);
                try { v43.read(v15, Array); } catch (e) {}
FuzzerInjectionPoint(37);
                const v45 = a7?.constructor;
FuzzerInjectionPoint(38);
                try { v45(); } catch (e) {}
FuzzerInjectionPoint(39);
                const v47 = a8--;
FuzzerInjectionPoint(40);
                const v48 = a8[0];
FuzzerInjectionPoint(41);
                v48 ?? v48;
FuzzerInjectionPoint(42);
                v48 ?? v48;
FuzzerInjectionPoint(43);
                return v47;
FuzzerInjectionPoint(44);
            },

        };
FuzzerInjectionPoint(46);
        v51.p();
FuzzerInjectionPoint(47);
        return f5;
FuzzerInjectionPoint(48);
    }
FuzzerInjectionPoint(49);
    const v53 = f5();
FuzzerInjectionPoint(50);
    f5();
FuzzerInjectionPoint(51);
    const v55 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(52);
    function f56(a57, a58) {
FuzzerInjectionPoint(53);
        %OptimizeFunctionOnNextCall(v53);
FuzzerInjectionPoint(54);
        v53();
FuzzerInjectionPoint(55);
    }
FuzzerInjectionPoint(56);
    v55.toString = f56;
FuzzerInjectionPoint(57);
    class C60 extends Set {

        [v55] = v55;

    }
FuzzerInjectionPoint(60);
    return f0;
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
f0();
FuzzerInjectionPoint(63);
f0();