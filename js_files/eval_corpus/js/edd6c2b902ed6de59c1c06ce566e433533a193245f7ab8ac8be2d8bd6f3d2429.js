
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function F5(a7, a8) {

        if (!new.target) { throw 'must be called with new'; }

        const v9 = new Float32Array();

        [...v9];

    }

    new F5();

    const v12 = [4,-61572,9,1957989437,1073741824,128,-2];

    for (let v13 = 0; v13 < 5; v13++) {

        Object.defineProperty(v12.__proto__, 0, { enumerable: true, value: v13 });

    }

    return f0;

}

const v18 = new Worker(f0, { type: "function" });

v18.getMessage(Worker, Worker);