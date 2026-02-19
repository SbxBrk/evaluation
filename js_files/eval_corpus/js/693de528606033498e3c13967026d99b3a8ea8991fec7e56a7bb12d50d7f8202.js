
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[9,-4432,1674090187];
FuzzerInjectionPoint(2);
[-509021188,1877991101,-1024,2];
FuzzerInjectionPoint(3);
[536870887,24073,53060,-1514166415,2147483647,-65535,512];
FuzzerInjectionPoint(4);
new Uint8Array(2878);
FuzzerInjectionPoint(5);
new Uint32Array(347);
FuzzerInjectionPoint(6);
new Uint8Array(0);
FuzzerInjectionPoint(7);
function f15() {
FuzzerInjectionPoint(8);
    const v16 = [536870912,4];
FuzzerInjectionPoint(9);
    for (let [i22, i23] = (() => {
FuzzerInjectionPoint(10);
            let v18;
FuzzerInjectionPoint(11);
            try { v18 = Reflect.construct(f15, Reflect, v16); } catch (e) {}
FuzzerInjectionPoint(12);
            const v19 = [v18,v18,v18,v18];
FuzzerInjectionPoint(13);
            v16.copyWithin;
FuzzerInjectionPoint(14);
            v19[5] = Uint32Array;
FuzzerInjectionPoint(15);
            return [v18, 10];
FuzzerInjectionPoint(16);
        })();

        i22 === i22, i22;

        ) {
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    return v16;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
class C29 {

    constructor(a31, a32) {
FuzzerInjectionPoint(24);
        const v47 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0D,

            0x02, 0x60, 0x00, 0x00, 0x60, 0x05, 0x7D, 0x7C, 0x7C, 0x7C,

            0x7C, 0x01, 0x7D, 0x03, 0x02, 0x01, 0x01, 0x04, 0x01, 0x00,

            0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01, 0x02,

            0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x43, 0x01,

            0x41, 0x07, 0x01, 0x7F, 0x01, 0x7F, 0x01, 0x7F, 0x01, 0x7C,

            0x01, 0x7E, 0x01, 0x7F, 0x01, 0x7F, 0x41, 0x0A, 0x21, 0x05,

            0x03, 0x00, 0x41, 0x01, 0x21, 0x06, 0x20, 0x05, 0x20, 0x06,

            0x6B, 0x21, 0x07, 0x44, 0x00, 0x00, 0x00, 0xE2, 0xFF, 0xFF,

            0xAF, 0x41, 0x21, 0x08, 0x20, 0x08, 0xB0, 0x21, 0x09, 0x41,

            0x00, 0x21, 0x0A, 0x20, 0x05, 0x20, 0x0A, 0x47, 0x21, 0x0B,

            0x20, 0x0B, 0x0D, 0x00, 0x0B, 0x0B,

        ])));
FuzzerInjectionPoint(38);
    }

}
FuzzerInjectionPoint(40);
try { new C29(); } catch (e) {}
FuzzerInjectionPoint(41);
f15();
FuzzerInjectionPoint(42);
f15();
FuzzerInjectionPoint(43);
%OptimizeMaglevOnNextCall(f15);
FuzzerInjectionPoint(44);
f15();