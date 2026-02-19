
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v3 = {

        get h() {

            const v2 = %WasmArray();

            return v2;

        },

    };

    return v3;

}

const v4 = f0();

class C5 {

    2398 = v4;

}

const v6 = new C5();

function f7(a8, a9) {

    return C5;

}

const v12 = [v6];

new Worker(f7, { arguments: v12, type: "function" });