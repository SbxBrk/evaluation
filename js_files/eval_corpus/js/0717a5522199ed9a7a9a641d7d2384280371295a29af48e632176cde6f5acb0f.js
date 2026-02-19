
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    const v6 = Array.fromAsync();

    const t2 = v6.constructor;

    new t2(a4);

    v6.then();

    return f1;

}

f1(f1, Uint8Array, f1);

const v25 = {

    toString(a12, a13, a14, a15) {

        function f16(a17, a18, a19, a20) {

            return ({ ...this }).testRunner.quit(a12);

        }

        return f16();

    },

};

v25.toString();