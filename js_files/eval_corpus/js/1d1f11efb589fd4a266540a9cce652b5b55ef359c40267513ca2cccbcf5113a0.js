
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v48 = {

        p(a3, a4) {
FuzzerInjectionPoint(4);
            const v5 = a4 * a4;
FuzzerInjectionPoint(5);
            const v8 = Array(Array);
FuzzerInjectionPoint(6);
            const v10 = constructor(v5, 16);
FuzzerInjectionPoint(7);
            const t3 = v10.SyntaxError;
FuzzerInjectionPoint(8);
            t3(v8);
FuzzerInjectionPoint(9);
            const v13 = v10.load;
FuzzerInjectionPoint(10);
            v13();
FuzzerInjectionPoint(11);
            v13();
FuzzerInjectionPoint(12);
            const v17 = new Int16Array(16);
FuzzerInjectionPoint(13);
            v17[11];
FuzzerInjectionPoint(14);
            new Uint8ClampedArray(5);
FuzzerInjectionPoint(15);
            new Float64Array(257);
FuzzerInjectionPoint(16);
            const v26 = new Map();
FuzzerInjectionPoint(17);
            const v27 = [-2.220446049250313e-16,-328008.1676476556,-212.8911012205623];
FuzzerInjectionPoint(18);
            const v28 = [NaN,-3.0,-1.143343872895207e+308,-2.0,-78584.51956047688,6.2218945322514365,-203.0976612475954,0.0];
FuzzerInjectionPoint(19);
            try { v28.flat(); } catch (e) {}
FuzzerInjectionPoint(20);
            const v30 = [-3.0,-3.0,9.979479837405005,291.39304012444336,-5.0,-4.0,-509.97514388984877,-3.0,0.9960639624260388];
FuzzerInjectionPoint(21);
            0 < 0;
FuzzerInjectionPoint(22);
            const v33 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));
FuzzerInjectionPoint(28);
            class C34 {

            }
FuzzerInjectionPoint(30);
            super.h = 0;
FuzzerInjectionPoint(31);
            try { Symbol.keyFor(v26); } catch (e) {}
FuzzerInjectionPoint(32);
            new C34(Array, v30);
FuzzerInjectionPoint(33);
            new C34(v27);
FuzzerInjectionPoint(34);
            const v39 = constructor(Array, constructor, 16);
FuzzerInjectionPoint(35);
            try { v39.read(); } catch (e) {}
FuzzerInjectionPoint(36);
            const v41 = a3?.constructor;
FuzzerInjectionPoint(37);
            try { v41(); } catch (e) {}
FuzzerInjectionPoint(38);
            a4--;
FuzzerInjectionPoint(39);
            const v44 = a4[0];
FuzzerInjectionPoint(40);
            v44 ?? v44;
FuzzerInjectionPoint(41);
            const v46 = v44 ?? v44;
FuzzerInjectionPoint(42);
            v46 ?? v46;
FuzzerInjectionPoint(43);
            return v8;
FuzzerInjectionPoint(44);
        },

    };
FuzzerInjectionPoint(46);
    v48.p(Set);
FuzzerInjectionPoint(47);
    return f1;
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
const v50 = f1();
FuzzerInjectionPoint(50);
f1();
FuzzerInjectionPoint(51);
const v52 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(52);
function f53(a54, a55) {
FuzzerInjectionPoint(53);
    %OptimizeFunctionOnNextCall(v50);
FuzzerInjectionPoint(54);
    v50();
FuzzerInjectionPoint(55);
    return a54;
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
v52.toString = f53;
FuzzerInjectionPoint(58);
class C57 extends Set {

    [v52] = v52;

}