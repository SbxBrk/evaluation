
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint32Array(5);

const v5 = new BigInt64Array();

v5?.constructor;

Uint8ClampedArray.name = Uint8ClampedArray;

new Uint8ClampedArray();

function f10(a11, a12) {

    a12 >>> a12;

    const v14 = {

        [a12]: Uint8ClampedArray,

        ...v5,

        4: Uint32Array,

        e: a12,

        h: 5,

        a: a11,

    };

    v14[1530] = v14;

    return v14;

}

f10(257);

f10(2898, 5);

(5)[798];

function f18(a19, a20, a21) {

    return f18;

}

const t24 = "function";

t24[3] = "function";

const v25 = new Worker(f18, { type: "function" });

v25.postMessage(/(aT)/mudgiy);