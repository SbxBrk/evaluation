
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(7);
const v3 = /ec5a\q/mdgi;
FuzzerInjectionPoint(8);
function f4() {
FuzzerInjectionPoint(9);
    class C5 {

    }
FuzzerInjectionPoint(11);
    let v6;
FuzzerInjectionPoint(12);
    try { v6 = C5(); } catch (e) {}
FuzzerInjectionPoint(13);
    function f7() {
FuzzerInjectionPoint(14);
        [4362,v3,4362,[C5,-4294967297,v2],v6];
FuzzerInjectionPoint(15);
        [1400870450,-9223372036854775807,-15056,-2147483649];
FuzzerInjectionPoint(16);
        [49523,1073741825,-12,5,-4294967295];
FuzzerInjectionPoint(17);
        return 4362;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    try { f7(); } catch (e) {}
FuzzerInjectionPoint(20);
    Object.defineProperty(C5, "m", { configurable: true, get: f7 });
FuzzerInjectionPoint(21);
    with (/\11/msgiy) {
FuzzerInjectionPoint(22);
        for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(23);
            try { C5["m"](); } catch (e) {}
FuzzerInjectionPoint(24);
        }
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    return v2;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f4();
FuzzerInjectionPoint(29);
f4();
FuzzerInjectionPoint(30);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(31);
f4();