
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    try {

        f0();

    } catch(e5) {

        const v7 = d8.serializer;

        const v8 = v7.serialize;

        function f9(a10, a11) {

            return a11;

        }

        new Worker(f9, { type: "function" });

        v7.deserialize(v8(e5));

    }

    return f0;

}

f0(f0, f0, f0);