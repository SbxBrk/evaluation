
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
function f1(a2, a3) {
FuzzerInjectionPoint(8);
    Number["isNaN"](0, v0, 0, ..."isNaN");
FuzzerInjectionPoint(9);
    return Number;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(12);
    ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f1);
FuzzerInjectionPoint(13);
    return a11;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v14 = f8();
FuzzerInjectionPoint(16);
const v15 = f8(v14, v14, v0);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(18);
f8(v14, v15, v15);