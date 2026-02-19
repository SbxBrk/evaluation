
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Float16Array;

const v7 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v8 = new v2(v7);

function f9() {

    return v8;

}

const v11 = new Float32Array(v7);

function f12() {

}

Object.defineProperty(f12, Symbol.species, { enumerable: true, value: f9 });

Object.defineProperty(v11, "constructor", { enumerable: true, value: f12 });

v11.slice();

class C16 {

    constructor(a18, a19) {

        try {

            super.asIntN();

        } catch(e21) {

            e21.name = e21;

            e21.stack;

        }

    }

}

new C16();