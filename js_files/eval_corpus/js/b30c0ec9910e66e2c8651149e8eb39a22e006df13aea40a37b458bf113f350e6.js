
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v5 = /abc?/musg.__proto__;

    const v7 = ({ 105: v5 })[105];

    function f8() {

        return v7;

    }

    v7.constructor = f8;

    return f0;

}

const v12 = new Worker(f0, { type: "function" });

v12.getMessage(v12, Worker, Worker, Worker);