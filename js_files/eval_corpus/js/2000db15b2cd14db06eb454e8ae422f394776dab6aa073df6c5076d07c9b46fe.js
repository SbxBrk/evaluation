
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    const v3 = [-1000000000.0,-4.427639709174855,1e-15,499654.8236879809];

    function f4() {

        this.postMessage(83);

        function f7(a8) {

            return a1;

        }

        this.onmessage = f7;

        v3[5];

        return 83;

    }

    const v13 = new Worker(f4, { type: "function" });

    v13[Symbol.toPrimitive] = f4;

    v13 != 512;

    return v13;

}

f0(f0);

f0();

f0();