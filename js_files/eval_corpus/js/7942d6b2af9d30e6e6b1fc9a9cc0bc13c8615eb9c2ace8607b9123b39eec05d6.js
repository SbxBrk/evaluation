
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(7);
function f1() {
FuzzerInjectionPoint(8);
    const v2 = [536870912,4];
FuzzerInjectionPoint(9);
    for (let [i6, i7] = (() => {
FuzzerInjectionPoint(10);
            0 !== 0;
FuzzerInjectionPoint(11);
            return [0, 10];
FuzzerInjectionPoint(12);
        })();

        (() => {
FuzzerInjectionPoint(14);
            try { Set.isSubsetOf(); } catch (e) {}
FuzzerInjectionPoint(15);
            9007199254740992 || Set;
FuzzerInjectionPoint(16);
            i6 && i6;
FuzzerInjectionPoint(17);
            class C15 {

            }
FuzzerInjectionPoint(19);
            return i6;
FuzzerInjectionPoint(20);
        })();

        ) {
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    const v20 = v2[7];
FuzzerInjectionPoint(24);
    v20 ?? v20;
FuzzerInjectionPoint(25);
    return f1;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f1();
FuzzerInjectionPoint(28);
f1();
FuzzerInjectionPoint(29);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(30);
f1();