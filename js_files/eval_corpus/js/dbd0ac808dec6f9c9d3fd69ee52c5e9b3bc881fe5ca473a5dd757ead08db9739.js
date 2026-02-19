
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    let v4 = null;

    for (let v6 = 0; v6 < 5; v6++) {

        function f7(a8, a9, a10) {

            return a9;

        }

        if (!(a1 === Date)) {

            let v12 = 6;

            const v13 = v12++;

            const v14 = [4,-61572,9,1957989437,1073741824,128,-2];

            let v15 = -4294967295;

            [v4,v15] = v14;

            constructor(constructor, [v13,v13,v13], constructor);

            Date.Intl;

            const v20 = {};

        }

    }

    return f0;

}

const v24 = new Worker(f0, { type: "function" });

v24.getMessage();