
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v6 = 0; v6 < 5; v6++) {

        function f7(a8, a9, a10) {

            return a10;

        }

        if (!(null === Date)) {

            let v12 = undefined;

            const v13 = [4,-61572,9,1957989437,1073741824,128,-2];

            let v14 = -4294967295;

            [v12,v14] = v13;

        }

    }

    return a2;

}

const v17 = { type: "function" };

const v18 = new Worker(f0, v17);

v18.getMessage(v18, v17, v17, v17, v18);