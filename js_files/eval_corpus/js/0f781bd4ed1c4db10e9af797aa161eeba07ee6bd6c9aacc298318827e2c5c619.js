
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer(1205);

const v4 = new Int8Array(v2);

function f5(a6, a7) {

    const t3 = this.Float16Array;

    new t3(v4);

    return f5;

}

class C11 {

    static {

        function f13() {

            return f5;

        }

        function f14(a15) {

            return C11;

        }

        Object.defineProperty(this, "constructor", { configurable: true, enumerable: true, get: f13, set: f14 });

        const t16 = this.constructor;

        t16();

    }

}