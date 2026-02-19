
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[0.4750407656396318,-4.2089095487946903e+307,0.6835971520220573,4.0,1e-15,0.0,1000000000000.0,986389.3811076824,-3.0];

const v5 = new Uint8ClampedArray();

v5.entries();

const v7 = new Uint8ClampedArray();

v7.reverse();

function f10(a11, a12, a13) {

    function f14(a15) {

        delete Int8Array["56829"];

        a11 >>= -1.7976931348623157e+308;

        a15.__proto__ = a15;

    }

    f14();

}

const v20 = [];

new Worker(f10, { arguments: v20, type: "function" });