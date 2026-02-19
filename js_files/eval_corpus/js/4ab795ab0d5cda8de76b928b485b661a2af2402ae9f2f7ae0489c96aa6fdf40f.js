
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4, a5) {

        const v6 = a5.constructor;

        try { v6("function"); } catch (e) {}

    }

}

new C2(-1.0, C2);

const v11 = new BigUint64Array(2914);

v11.indexOf();

class C13 {

    m(a15) {

        function f16(a17, a18) {

            return a18;

        }

        const v22 = new Worker(f16, { type: "function" });

        return v22;

    }

}

const v23 = new C13();

v23.m().terminateAndWait();