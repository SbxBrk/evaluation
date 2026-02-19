
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(1205, { maxByteLength: 389533262 });

const v6 = new Int8Array(v4);

function f7(a8, a9) {

    const t3 = this.Float16Array;

    new t3(v6);

    return this;

}

class C13 {

    static {

        function f15() {

            return f7;

        }

        function f16(a17) {

            return v6;

        }

        Object.defineProperty(this, "constructor", { configurable: true, enumerable: true, get: f15, set: f16 });

        const t16 = this.constructor;

        t16();

    }

}