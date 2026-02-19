
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    const v6 = new Uint32Array(3127);

    function f8() {

        return v6;

    }

    function f9(a10, a11, a12, a13) {

    }

    let v14 = f9(a3, f9, v6, 3127);

    class C15 {

    }

    class C16 extends C15 {

    }

    [v14,f8,...BigInt64Array] = f8();

    class C18 {

    }

    const v19 = {};

    const v21 = { ...Int32Array };

}

const v25 = new Worker(f1, { type: "function" });

v25.getMessage();