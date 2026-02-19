
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

}

f0.constructor();

const v17 = {

    toString(a3, a4, a5, a6) {

        function f7(a8, a9, a10, a11) {

            const v13 = ({ ...this }).testRunner;

            let v14 = new WebAssembly.Tag({parameters: []});

            v13.quit();

        }

        f7();

    },

};

v17.toString();