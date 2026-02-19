
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    const v6 = %WasmArray();

    new Uint8ClampedArray(536870889);

    const t3 = Array.fromAsync().constructor;

    new t3(a4);

}

f1(f1, Uint8Array, f1);

const v28 = {

    toString(a15, a16, a17, a18) {

        function f19(a20, a21, a22, a23) {

            ({ ...this }).testRunner.quit(a15);

            return a20;

        }

        return f19();

    },

};

v28.toString();