
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(3);
    const v5 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(9);
    const v9 = {

        [a1](a7, a8) {
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    let v10 = 10;
FuzzerInjectionPoint(14);
    for (; v10--;) {
FuzzerInjectionPoint(15);
        function F12() {
FuzzerInjectionPoint(16);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        [-9007199254740990,-2071911518,268435439,-2147483649];
FuzzerInjectionPoint(19);
        [257,-268435456,64,39124,1073741824,10,-16,-9007199254740991,268435441];
FuzzerInjectionPoint(20);
        class C16 {

        }
FuzzerInjectionPoint(22);
        class C17 {

            toString(a19, a20) {
FuzzerInjectionPoint(24);
            }

        }
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    return a2;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f0(f0(f0, f0, f0), f0, f0);
FuzzerInjectionPoint(30);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(31);
f0();