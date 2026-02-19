
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = "toStringTag";
FuzzerInjectionPoint(2);
class C3 {

    valueOf(a5, a6) {
FuzzerInjectionPoint(4);
        for (let i9 = 0, i10 = 10; i9; i9++) {
FuzzerInjectionPoint(5);
            ({"e":a5,"g":i9,"length":i9,...i9} = v2);
FuzzerInjectionPoint(6);
            v2 = i9;
FuzzerInjectionPoint(7);
            super[i9] = i9;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
const v16 = [1024,127,2];
FuzzerInjectionPoint(12);
function f17(a18, a19, a20) {
FuzzerInjectionPoint(13);
    v16(a18, a18, C3, a18, a19);
FuzzerInjectionPoint(14);
    const v28 = {

        ["e"](a24, a25, a26, a27) {
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    const v36 = {

        [a20](a30) {
FuzzerInjectionPoint(20);
            const v35 = {

                n(a32, a33) {
FuzzerInjectionPoint(22);
                    const v34 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                        0x01, 0x00,

                    ])));
FuzzerInjectionPoint(28);
                    return a33;
FuzzerInjectionPoint(29);
                },

            };
FuzzerInjectionPoint(31);
        },

    };
FuzzerInjectionPoint(33);
    eval();
FuzzerInjectionPoint(34);
    return "e";
FuzzerInjectionPoint(35);
}