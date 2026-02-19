
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -65537;

while ((() => {

        function f1(a2, a3, a4) {

            const v7 = new Float32Array(a3);

            v7[0] = 1.2042775135010892e+308;

            return f1;

        }

        f1();

        f1();

        return v0;

    })()) {

    v0++;

}