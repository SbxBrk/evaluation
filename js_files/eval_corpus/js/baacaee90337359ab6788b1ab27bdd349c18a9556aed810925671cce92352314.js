
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v1 of "execution") {

    const v4 = { execution: "async" };

    gc(v4);

    let v6 = -1.7976931348623157e+308;

    v6--;

    const v8 = v6 + v6;

    const v23 = {

        toString(a10, a11, a12, a13) {

            function f14(a15, a16, a17, a18) {

                const v20 = ({ ...this }).testRunner;

                v20.quit("execution", v20, v4, v1, a10);

                return "execution";

            }

            f14(a10, v8, this, this);

            return a10;

        },

    };

    v23.toString(gc, v23);

}