
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [1000000.0,0.0,0.04012685095241253,41.56262289961501,-1000000000.0,3.025650235887337];
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        const v4 = v2.e;
FuzzerInjectionPoint(5);
        const v5 = [255,8,-4,1,1318086974];
FuzzerInjectionPoint(6);
        const v7 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));
FuzzerInjectionPoint(12);
        [-7.807881000850014,f1];
FuzzerInjectionPoint(13);
        [v4];
FuzzerInjectionPoint(14);
        const t15 = "dNd";
FuzzerInjectionPoint(15);
        t15[2699094064] -= v5;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return -7.807881000850014;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(22);
f1();