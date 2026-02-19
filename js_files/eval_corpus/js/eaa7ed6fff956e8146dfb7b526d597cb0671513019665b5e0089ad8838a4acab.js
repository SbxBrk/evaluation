
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [-2.4208754770424212];
FuzzerInjectionPoint(2);
const v1 = [0.3288411521332846,-3.473261011015312,-1.294563980857601e+308,1000.0,3.0836465435747075e+307,830028.5523344015,-530.7598566734546,9.705608757237197e+305,0.5261197015695566,5.0];
FuzzerInjectionPoint(3);
const v2 = [892948.2892382063,1.0,3.0];
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    const v17 = {

        [v2]: a5,

        b: v0,

        4: a5,

        d: a5,

        __proto__: v0,

        536870889: a5,

        [a5](a7) {
FuzzerInjectionPoint(13);
            function f8(a9, a10) {
FuzzerInjectionPoint(14);
                Object.defineProperty(v0, "b", { enumerable: true, value: a9 });
FuzzerInjectionPoint(15);
                [1e-15];
FuzzerInjectionPoint(16);
                return [4.0,-9.527084697986083,6.503320566611208,-4.0];
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            let v13;
FuzzerInjectionPoint(19);
            try { v13 = new a5(v1, a7, v2, this, v0, a4, a7); } catch (e) {}
FuzzerInjectionPoint(20);
            a5[781333284] >>= v13;
FuzzerInjectionPoint(21);
            a4.__proto__ = v2;
FuzzerInjectionPoint(22);
        },

    };
FuzzerInjectionPoint(24);
    const v22 = new SharedArrayBuffer(1415, { maxByteLength: 1415 });
FuzzerInjectionPoint(25);
    const v24 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x07,

        0x01, 0x60, 0x02, 0x6F, 0x6F, 0x01, 0x6F, 0x02, 0x17, 0x01,

        0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69,

        0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x33,

        0x00, 0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00,

        0x0A, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01,

        0x03, 0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02,

        0x00, 0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x00, 0x00,

        0x00, 0x0A, 0x01, 0x00,

    ])),

    { imports: {

        import_0_v3: f3,

    } });
FuzzerInjectionPoint(39);
    v24.exports;
FuzzerInjectionPoint(40);
    v0 ^= v0;
FuzzerInjectionPoint(41);
    try { v22.grow(); } catch (e) {}
FuzzerInjectionPoint(42);
    return v17;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
const v27 = f3(v2);
FuzzerInjectionPoint(45);
const v28 = f3(v2, v0);
FuzzerInjectionPoint(46);
const v29 = [v28,f3,v1,v0];
FuzzerInjectionPoint(47);
const v30 = [v0,v1,v0];
FuzzerInjectionPoint(48);
class C31 {

    static #a = v29;

    constructor(a33, a34, a35) {
FuzzerInjectionPoint(51);
        try {
FuzzerInjectionPoint(52);
            f3(536870912, v27);
FuzzerInjectionPoint(53);
            %PrepareFunctionForOptimization(f3);
FuzzerInjectionPoint(54);
            f3(536870912, v27);
FuzzerInjectionPoint(55);
            f3(536870912, v27);
FuzzerInjectionPoint(56);
            %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(57);
            f3(536870912, v27);
FuzzerInjectionPoint(58);
            v30.#a;
FuzzerInjectionPoint(59);
        } catch(e44) {
FuzzerInjectionPoint(60);
        }
FuzzerInjectionPoint(61);
    }

    [v2];

    static #d;

    static [v2];

}
FuzzerInjectionPoint(66);
new C31(v2, f3, v28);
FuzzerInjectionPoint(67);
const v46 = {};
FuzzerInjectionPoint(68);
C31.d;