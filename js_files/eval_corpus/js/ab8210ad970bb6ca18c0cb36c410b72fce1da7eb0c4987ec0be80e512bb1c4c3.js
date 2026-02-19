
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = %WasmStruct();

function f1() {

    const v4 = {

        e: v0,

        set c(a3) {

        },

    };

    class C5 {

        toString(a7, a8) {

        }

    }

    const v9 = new C5();

    function f10(a11, a12, a13) {

        return a12;

    }

    function f14() {

        v9 != "";

        return v9;

    }

    return v4;

}

const v17 = f1();

class C18 {

    [f1] = v17;

}

const v19 = new C18();

function f20(a21, a22) {

    return v19;

}

const v25 = [v19];

new Worker(f20, { arguments: v25, type: "function" });