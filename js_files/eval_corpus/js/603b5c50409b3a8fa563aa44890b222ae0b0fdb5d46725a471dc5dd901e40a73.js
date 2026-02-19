
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v8 = {

    toString() {
FuzzerInjectionPoint(3);
        for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(4);
            const v4 = new Int32Array(v1);
FuzzerInjectionPoint(5);
            2248 ** v4.join("b");
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
const v10 = { [v8]: -1243388647n };