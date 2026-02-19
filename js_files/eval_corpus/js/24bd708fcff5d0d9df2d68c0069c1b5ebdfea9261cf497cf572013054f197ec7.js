
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    for (let v1 = 0; v1 < 10; v1++) {

        const v6 = new Date(v1);

        v6.setFullYear("-4096");

        ([512,-580373.6716233599,v6])[2].toJSON();

    }

    return f0;

}

const v14 = new Worker(f0, { type: "function" });

v14.getMessage("function", f0);