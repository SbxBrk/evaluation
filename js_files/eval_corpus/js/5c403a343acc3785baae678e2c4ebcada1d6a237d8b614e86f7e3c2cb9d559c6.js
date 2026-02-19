
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /(?:a{5,1000000}){3,1000000}?/mudsg;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    [-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0];
FuzzerInjectionPoint(4);
    const v6 = new ArrayBuffer();
FuzzerInjectionPoint(5);
    const v8 = new DataView(v6);
FuzzerInjectionPoint(6);
    try { v8.setInt8(1, 647512162n); } catch (e) {}
FuzzerInjectionPoint(7);
    const v11 = [-1000000000.0,1.0,1e-15,1000000000000.0,-0.0,-81.27764816663489,-2.220446049250313e-16,-538337.8488971952];
FuzzerInjectionPoint(8);
    [1.2415723397903414e+308];
FuzzerInjectionPoint(9);
    v1 < v11;
FuzzerInjectionPoint(10);
    const v14 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(20);
f2();