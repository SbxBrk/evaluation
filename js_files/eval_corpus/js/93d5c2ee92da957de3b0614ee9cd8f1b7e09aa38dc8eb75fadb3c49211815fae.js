
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    const v39 = {

        m(a8, a9, a10, a11) {
FuzzerInjectionPoint(7);
        },

        valueOf(a13, a14, a15, a16) {
FuzzerInjectionPoint(9);
            const v17 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));
FuzzerInjectionPoint(15);
            class C19 {

            }
FuzzerInjectionPoint(17);
            const v20 = C19.constructor;
FuzzerInjectionPoint(18);
            function f22() {
FuzzerInjectionPoint(19);
                function f23(a24) {
FuzzerInjectionPoint(20);
                }
FuzzerInjectionPoint(21);
                function f25(a26, a27, a28) {
FuzzerInjectionPoint(22);
                    f23 ** f23;
FuzzerInjectionPoint(23);
                }
FuzzerInjectionPoint(24);
                f25(0.6605149937330983);
FuzzerInjectionPoint(25);
                Array ?? Array;
FuzzerInjectionPoint(26);
                class C33 {

                    constructor(a35, a36) {
FuzzerInjectionPoint(28);
                        -15 % -15;
FuzzerInjectionPoint(29);
                    }

                    [v20] = f25;

                }
FuzzerInjectionPoint(32);
            }
FuzzerInjectionPoint(33);
        },

    };
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
function F40(a42, a43, a44, a45) {
FuzzerInjectionPoint(37);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
class C46 extends F40 {

}
FuzzerInjectionPoint(41);
let v47 = undefined;
FuzzerInjectionPoint(42);
function f48(a49, a50, a51) {
FuzzerInjectionPoint(43);
    const v52 = {};
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
function f53() {
FuzzerInjectionPoint(46);
    const v54 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(47);
    for (let v55 = 0; v55 < 5; v55++) {
FuzzerInjectionPoint(48);
    }
FuzzerInjectionPoint(49);
    let v56 = -4294967295;
FuzzerInjectionPoint(50);
    [v47,v56] = v54;
FuzzerInjectionPoint(51);
    for (let v57 = 0; v57 < 5; v57++) {
FuzzerInjectionPoint(52);
    }
FuzzerInjectionPoint(53);
    Symbol.dispose;
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
f53();
FuzzerInjectionPoint(56);
f53();
FuzzerInjectionPoint(57);
%OptimizeMaglevOnNextCall(f53);
FuzzerInjectionPoint(58);
f53();