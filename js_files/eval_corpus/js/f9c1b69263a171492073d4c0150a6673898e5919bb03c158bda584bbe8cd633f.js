
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1e-15;
FuzzerInjectionPoint(2);
function* f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
    v0 = 0.1448691127490499;
FuzzerInjectionPoint(4);
    const v8 = [-1000000.0,-892.008044155704,0.5268205679540252,0.8181032004467159,854.2557257679302,-2.220446049250313e-16,1.0,-485.23640700516717,Infinity];
FuzzerInjectionPoint(5);
    const v10 = {};
FuzzerInjectionPoint(6);
    const a = Date;
FuzzerInjectionPoint(7);
    const v13 = v10 ^ -3.0;
FuzzerInjectionPoint(8);
    let v14 = undefined;
FuzzerInjectionPoint(9);
    function f15(a16) {
FuzzerInjectionPoint(10);
        return v8;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f15(v13);
FuzzerInjectionPoint(13);
    v14 = f15;
FuzzerInjectionPoint(14);
    class C18 {

        static {
FuzzerInjectionPoint(16);
            v8.reduce();
FuzzerInjectionPoint(17);
        }

    }
FuzzerInjectionPoint(19);
    const v21 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(25);
    let v22 = 5;
FuzzerInjectionPoint(26);
    --v22;
FuzzerInjectionPoint(27);
    yield 8.862371043647107e+307;
FuzzerInjectionPoint(28);
    return v21;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f3();
FuzzerInjectionPoint(31);
f3(8.862371043647107e+307, 8.862371043647107e+307, f3, v0);
FuzzerInjectionPoint(32);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(33);
f3(0.1448691127490499, 8.862371043647107e+307, v0, 0.1448691127490499);