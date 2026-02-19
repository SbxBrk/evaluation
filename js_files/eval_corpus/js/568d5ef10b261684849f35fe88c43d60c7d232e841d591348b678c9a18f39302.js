
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array(Uint16Array);
FuzzerInjectionPoint(2);
const v2 = v1.indexOf();
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    a5 ?? a5;
FuzzerInjectionPoint(5);
    -a4;
FuzzerInjectionPoint(6);
    let v10 = new BigUint64Array();
FuzzerInjectionPoint(7);
    function f11() {
FuzzerInjectionPoint(8);
        Math.max(v10--);
FuzzerInjectionPoint(9);
        return f11;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v15 = f11();
FuzzerInjectionPoint(12);
    function f16(a17, a18) {
FuzzerInjectionPoint(13);
        return v15();
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    const v20 = a5 ?? a4;
FuzzerInjectionPoint(16);
    v20 ^ v20;
FuzzerInjectionPoint(17);
    Uint8Array.prototype = Uint8Array;
FuzzerInjectionPoint(18);
    const v23 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(19);
    const v24 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(20);
    function f25(a26, a27, a28) {
FuzzerInjectionPoint(21);
        7517 / a26;
FuzzerInjectionPoint(22);
        a28 / Math.log1p(536870887 << a26);
FuzzerInjectionPoint(23);
        return v2;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    f25();
FuzzerInjectionPoint(26);
    f25(v24);
FuzzerInjectionPoint(27);
    for (let v38 = 0; v38 < 5; v38++) {
FuzzerInjectionPoint(28);
        v23[v38];
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    v20 ?? v20;
FuzzerInjectionPoint(31);
    const v41 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(37);
    const v45 = {

        [a4](a43, a44) {
FuzzerInjectionPoint(39);
        },

    };
FuzzerInjectionPoint(41);
    Object.defineProperty([268435456,-11,3], 2147483648, { writable: true, configurable: true, enumerable: true, value: Float32Array });
FuzzerInjectionPoint(42);
    let v48 = 10;
FuzzerInjectionPoint(43);
    for (; v48--;) {
FuzzerInjectionPoint(44);
    }
FuzzerInjectionPoint(45);
    v45.h = v45;
FuzzerInjectionPoint(46);
    v45.c = v45;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
f3(f3(v2), v2);
FuzzerInjectionPoint(49);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(50);
f3(v1, v1, v1);