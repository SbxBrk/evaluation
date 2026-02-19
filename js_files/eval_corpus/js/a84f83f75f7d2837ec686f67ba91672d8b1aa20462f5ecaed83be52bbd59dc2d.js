
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {

    if (!new.target) { throw 'must be called with new'; }

    function f4() {

        const t3 = ({}).__proto__;

        t3[Symbol.toPrimitive] = f4;

        return a3;

    }

    new Worker(f4, { type: "function" });

}

const v13 = new F0();

const t10 = v13.constructor;

new t10();