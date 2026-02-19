
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    function f2(a3) {

        this.console.trace();

        return f0;

    }

    return f2();

}

const v10 = new Proxy(f0, {});

v10.toJSON = v10;

function f11(a12, a13) {

    return a12;

}

const v16 = [f0];

new Worker(f11, { arguments: v16, type: "function" });