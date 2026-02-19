
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `

    function f2(a3, a4, a5) {

        function f6() {

            const v7 = [4,-61572,9,1957989437,1073741824,128,-2];

            const v8 = v7 >>> v7;

            for (let v9 = 0; v9 < 5; v9++) {

                Uint8ClampedArray[v8] = v8;

            }

            return f2;

        }

        const v14 = {

            valueOf(a11, a12) {

                /[\0]/mvsg;

                return a5;

            },

        };

        return f6;

    }

    new Worker(f2, { type: "function" });

`;

eval(v1);