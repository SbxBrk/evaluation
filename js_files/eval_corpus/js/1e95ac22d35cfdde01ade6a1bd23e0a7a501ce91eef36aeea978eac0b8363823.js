
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f6(a7, a8, a9, a10) {

    const v16 = {

        m(a12, a13) {

            switch (4294967295) {

                case 1e-15:

                    a8(a10, f6, 4294967295);

                    break;

            }

        },

    };

}

function f21(a22, a23, a24) {

    let v27 = new WebAssembly.Global({ value: "i32", mutable: false }, 57820);

    const v28 = %WasmStruct();

}

const v34 = [];

new Worker(f21, { arguments: v34, type: "function" });

class C37 extends f21 {

    5;

    #h;

}