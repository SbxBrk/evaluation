
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(Array);
FuzzerInjectionPoint(2);
const v4 = constructor();
FuzzerInjectionPoint(3);
const v5 = v4.SyntaxError;
FuzzerInjectionPoint(4);
try { v5(v2); } catch (e) {}
FuzzerInjectionPoint(5);
const v7 = v4.load;
FuzzerInjectionPoint(6);
try { v7(); } catch (e) {}
FuzzerInjectionPoint(7);
v7();
FuzzerInjectionPoint(8);
const v11 = new Int16Array(16);
FuzzerInjectionPoint(9);
v11[11];
FuzzerInjectionPoint(10);
new Uint8ClampedArray(5);
FuzzerInjectionPoint(11);
new Float64Array(257);
FuzzerInjectionPoint(12);
const v20 = new Map();
FuzzerInjectionPoint(13);
const v21 = [-2.220446049250313e-16,-328008.1676476556,-212.8911012205623];
FuzzerInjectionPoint(14);
const v22 = [NaN,-3.0,-1.143343872895207e+308,-2.0,-78584.51956047688,6.2218945322514365,-203.0976612475954,0.0];
FuzzerInjectionPoint(15);
try { v22.flat(); } catch (e) {}
FuzzerInjectionPoint(16);
const v24 = [-3.0,-3.0,9.979479837405005,291.39304012444336,-5.0,-4.0,-509.97514388984877,-3.0,0.9960639624260388];
FuzzerInjectionPoint(17);
0 < 0;
FuzzerInjectionPoint(18);
const v28 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(24);
class C29 {

    constructor(a31, a32) {
FuzzerInjectionPoint(26);
        function f33() {
FuzzerInjectionPoint(27);
            typeof f33;
FuzzerInjectionPoint(28);
            return a31;
FuzzerInjectionPoint(29);
        }
FuzzerInjectionPoint(30);
        for (let v35 = 0; v35 < 73; v35++) {
FuzzerInjectionPoint(31);
            super.h = 0;
FuzzerInjectionPoint(32);
        }
FuzzerInjectionPoint(33);
        Object.defineProperty(Array, "b", { get: Array, set: Array });
FuzzerInjectionPoint(34);
        try { Symbol.keyFor(v20); } catch (e) {}
FuzzerInjectionPoint(35);
        const v44 = {

            [Symbol]() {
FuzzerInjectionPoint(37);
            },

        };
FuzzerInjectionPoint(39);
        const v45 = [268435441,268435440,16];
FuzzerInjectionPoint(40);
        v45.concat(v45);
FuzzerInjectionPoint(41);
    }

}
FuzzerInjectionPoint(43);
new C29(Array, v24);
FuzzerInjectionPoint(44);
new C29(v21);
FuzzerInjectionPoint(45);
const v55 = constructor(Array, constructor, 16);
FuzzerInjectionPoint(46);
try { v55.read(); } catch (e) {}