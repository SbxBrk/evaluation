
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [Infinity,8.507832967117003e+306,4.0,816.5322824885845,428.6661737463237,292.3856176024201,795.1277043743758];
FuzzerInjectionPoint(2);
let v1 = [1000000000000.0,-8.588548784576294e+307,1000000000000.0,-1000.0,-3.0,1000000.0,-1.9100655113068008,4.171788067139058,0.2800088543530309];
FuzzerInjectionPoint(3);
[-1.4924545401705606e+308,1000000000000.0,161.5873774174852,1.1340438735424551e+308,-3.0,-109.72056914461086,-1000.0,4.219986942288642];
FuzzerInjectionPoint(4);
new WeakMap();
FuzzerInjectionPoint(5);
new Uint16Array(180);
FuzzerInjectionPoint(6);
v1 = v0;
FuzzerInjectionPoint(7);
for (let v9 = 0; v9 < 32; v9++) {
FuzzerInjectionPoint(8);
    v1["p" + v9] = v9;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new Uint32Array(Uint16Array);
FuzzerInjectionPoint(11);
new Uint32Array();
FuzzerInjectionPoint(12);
function f17() {
FuzzerInjectionPoint(13);
    [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(14);
    for (let v19 = 0; v19 < 5; v19++) {
FuzzerInjectionPoint(15);
        v19--;
FuzzerInjectionPoint(16);
        const v21 = v19++;
FuzzerInjectionPoint(17);
        undefined = v21;
FuzzerInjectionPoint(18);
        h = v21;
FuzzerInjectionPoint(19);
        %VerifyType(h);
FuzzerInjectionPoint(20);
        v1[197];
FuzzerInjectionPoint(21);
        ~v19;
FuzzerInjectionPoint(22);
        let v26 = v19 * v19;
FuzzerInjectionPoint(23);
        const v27 = v26--;
FuzzerInjectionPoint(24);
        v27 + v27;
FuzzerInjectionPoint(25);
        v19 || v19;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    return f17;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f17();
FuzzerInjectionPoint(30);
const v31 = f17();
FuzzerInjectionPoint(31);
const v33 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0D,

    0x01, 0x60, 0x09, 0x7D, 0x7F, 0x7E, 0x7F, 0x7D, 0x7D, 0x7D,

    0x7D, 0x7E, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05,

    0x01, 0x00, 0x0D, 0x03, 0x01, 0x00, 0x00, 0x06, 0x01, 0x00,

    0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(38);
%OptimizeMaglevOnNextCall(v31);
FuzzerInjectionPoint(39);
f17();