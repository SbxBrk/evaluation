
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigUint64Array();

const v7 = new Int8Array(0);

new Uint32Array();

new Uint8ClampedArray(v7, 0, 257);

class C15 extends Int16Array {

    static #b;

    static [Int16Array];

    #d;

    static #g = Int16Array;

}

class C19 {

}

function f20(a21, a22) {

    function f24(a25) {

        Object.defineProperty(this, 127, { configurable: true, get: f20, set: f20 });

        this.d = a25;

        const v26 = { __proto__: this, b: -65205n, apply: f24 };

        return a22;

    }

    return a22;

}

new Worker(f20, { type: "function" });