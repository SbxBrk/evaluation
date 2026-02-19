
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function F4() {

        if (!new.target) { throw 'must be called with new'; }

    }

    const v6 = new F4();

    for (let v7 = 0; v7 < 10; v7++) {

        const v8 = [0.2577902317551829,1000000000000.0,-0.0];

        function F9(a11, a12, a13) {

            if (!new.target) { throw 'must be called with new'; }

            const v14 = a11.toString();

            v14.split(v14);

        }

        new F9(v8);

    }

    return v6;

}

const v20 = new Worker(f0, { type: "function" });

v20.getMessage("function");