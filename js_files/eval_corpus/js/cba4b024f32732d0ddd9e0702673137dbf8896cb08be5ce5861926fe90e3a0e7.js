
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = 64;

const v5 = [2.220446049250313e-16,9.645823373953347e+307,0.8373675250292916,2.2250738585072014e-308,-1000000000000.0,-9.834775948324832,6.449756319370388e+307,0.9972996136844018,2.220446049250313e-16,-2.2250738585072014e-308];

[-1.7800165976807814e+308,1000.0,5.0,-0.0,-1.7976931348623157e+308,-4.71098872380556,-347767.4610877886];

-v5;

function f8(a9, a10, a11) {

    function f12(a13) {

        const v15 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

            0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

            0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

            0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

            0x01, 0x02, 0x00, 0x0B,

        ])));

        const v16 = v15.exports;

        let v17 = 0;

        do {

            v2 = Uint32Array | -1e-15;

            v17++;

        } while (v17 < 4)

        v16.w0();

        return a11;

    }

    %OptimizeFunctionOnNextCall(f12);

    f12(a10);

}

f8();

f8();