
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    function f1(a2, a3, a4) {

        function f5() {

            const v7 = [f5];

            ["MIN_VALUE",new.target,"2"];

            ["MIN_VALUE",new.target,v7];

            return a3;

        }

        for (let v12 = 0; v12 < 5; v12++) {

            ("p").search(f5);

        }

        return f1;

    }

    const v17 = { type: "function" };

    const v18 = new Worker(f1, v17);

    v18.getMessage(v17);

    return f0;

}

const v20 = [-0.0,-168.12221336515472,1.7976931348623157e+308,-645304.6166479,0.7979796234793373,-Infinity,0.9397926773028178,1e-15];

function f21(a22, a23) {

    return f0();

}

v20.valueOf = f21;

const v26 = new Float32Array();

v26.fill(v20);