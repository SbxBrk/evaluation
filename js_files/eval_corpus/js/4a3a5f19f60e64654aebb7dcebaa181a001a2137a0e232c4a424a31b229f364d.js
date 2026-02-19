
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    a2 ?? a2;
FuzzerInjectionPoint(3);
    function F5() {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    class C7 {

    }
FuzzerInjectionPoint(8);
    class C8 {

    }
FuzzerInjectionPoint(10);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(11);
        const v17 = {

            256: 982628288n,

            [a12]: F5,

            set a(a16) {
FuzzerInjectionPoint(15);
            },

            257: C8,

            6: Map,

            1073741824: C7,

            e: F5,

            ...a11,

        };
FuzzerInjectionPoint(22);
        return v17;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    f10(f10());
FuzzerInjectionPoint(25);
    -(a1 ?? a1);
FuzzerInjectionPoint(26);
    const v22 = a1 ?? a1;
FuzzerInjectionPoint(27);
    const v23 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(28);
    for (let v24 = 0; v24 < 5; v24++) {
FuzzerInjectionPoint(29);
        v23[v24];
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    v22 ?? v22;
FuzzerInjectionPoint(32);
    const v27 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(38);
    const v28 = a3 ?? a3;
FuzzerInjectionPoint(39);
    v28 ?? v28;
FuzzerInjectionPoint(40);
    const v33 = {

        [a1](a31, a32) {
FuzzerInjectionPoint(42);
        },

    };
FuzzerInjectionPoint(44);
    return a2;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
const v34 = f0();
FuzzerInjectionPoint(47);
f0();
FuzzerInjectionPoint(48);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(49);
f0(f0, v34, v34);