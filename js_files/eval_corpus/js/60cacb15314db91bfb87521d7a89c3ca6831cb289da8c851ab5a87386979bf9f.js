
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1.0,1000.0,-2.0,1.0,0.30200965239559385,317324.39412364387,4.823999498852113e+307,-3.4535023501773177,1000000000.0,0.21967933461322597];
FuzzerInjectionPoint(2);
async function* f2(a3, a4) {
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        return a3;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f6() {
FuzzerInjectionPoint(7);
        return f5;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v8 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(15);
    for (const v9 in Math) {
FuzzerInjectionPoint(16);
        yield* Array;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return v0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
%PrepareFunctionForOptimization(f2);
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(22);
f2(Array, v0);