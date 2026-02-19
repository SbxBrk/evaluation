
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int32Array(4096);

const v9 = {

    get f() {

        let v4 = this;

        try { JSON.stringify(v4); } catch (e) {}

        let v7 = undefined;

        [,,v7,...v4] = v3;

        JSON.stringify(v4, "function");

        return Int32Array;

    },

};

const v10 = { ...v9 };