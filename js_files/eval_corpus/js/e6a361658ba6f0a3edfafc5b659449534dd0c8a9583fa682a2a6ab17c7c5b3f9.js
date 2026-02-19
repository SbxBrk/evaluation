
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    return a3;

}

const v5 = `

    const v11 = new SharedArrayBuffer(174, { maxByteLength: 268435456 });

    new Int16Array(v11);

    /(ab)(\xed\xb0\x80)\x01/vi;

`;

function f14(a15, a16, a17) {

    const v18 = [1000,-9223372036854775808,64262204,1073741824,-2072514375,-1073741824];

    f0(f0, v18, v18);

    function f21() {

        const v24 = Array();

        v24[103] = -0.0;

        const v26 = v24[7];

        g = v26;

        switch (-4.0) {

            case v26:

                break;

        }

    }

    f21();

    return a17;

}

const v31 = [2,Worker,v5];

new Worker(f14, { arguments: v31, type: "function" });