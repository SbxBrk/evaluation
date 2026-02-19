
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int32Array();

function f3(a4, a5, a6) {

    let v7;

    try { v7 = a4(256, v1); } catch (e) {}

    Array.fromAsync(a5, Array, v7).constructor.any(a5);

    return a5;

}

const v12 = f3(f3);

const v27 = {

    toString(a14, a15, a16, a17) {

        function f18(a19, a20, a21, a22) {

            ({ ...this }).testRunner.quit(a17, a19, v1, v12);

            return a19;

        }

        return f18(v1, 256, v12, v1);

    },

};

v27.toString();