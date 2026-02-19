
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f8(a9, a10) {
FuzzerInjectionPoint(2);
    -3115n + -3115n;
FuzzerInjectionPoint(3);
    -3115n * -3115n;
FuzzerInjectionPoint(4);
    const v15 = [1815640915,-1024,-16,268435439,129,0,1763139665,-940820939,-128,5];
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
        Math.asin(Math);
FuzzerInjectionPoint(7);
    } catch(e18) {
FuzzerInjectionPoint(8);
        let e = v15;
FuzzerInjectionPoint(9);
    } finally {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return a10;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f8();
FuzzerInjectionPoint(14);
class C23 {

    constructor(a25, a26) {
FuzzerInjectionPoint(16);
        for (let i28 = 0;

            (() => {
FuzzerInjectionPoint(18);
                const v29 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                    0x01, 0x00,

                ])));
FuzzerInjectionPoint(24);
                return i28;
FuzzerInjectionPoint(25);
            })();

            ) {
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
        const t31 = this.e;
FuzzerInjectionPoint(29);
        t31(Int16Array, a26, gc);
FuzzerInjectionPoint(30);
        %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(31);
    }

    e = f8;

}
FuzzerInjectionPoint(34);
new C23();
FuzzerInjectionPoint(35);
new C23(5, 1);