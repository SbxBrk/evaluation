
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint16Array(64);

const v5 = this.WebAssembly;

let v6;

try { v6 = v5.compile(v3); } catch (e) {}

const v8 = Array.fromAsync();

const v10 = v8.constructor.reject(64, v8, v6, v8, v3);

const v41 = {

    toString(a12, a13, a14, a15) {

        function f16(a17, a18, a19) {

            function f20() {

                /TB(?<a>.)\k<a>abc|def|ghi(ab)\1[\cA](?:a{5,1000000}){3,1000000}/mudgy;

                /xyz{1,}^xxx$/vgy;

                return a18;

            }

            return ("p").search(f20);

        }

        const v27 = { type: "function" };

        const v28 = new Worker(f16, v27);

        v28.getMessage(v28, v27, this, v3);

        function f30(a31, a32, a33, a34) {

            ({ ...this }).testRunner.quit();

            return 65535;

        }

        f30();

        return Array;

    },

};

v41.toString(v10, v10, 1.0);