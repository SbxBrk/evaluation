
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v9 = {

    p(a2, a3) {
FuzzerInjectionPoint(3);
        const v7 = new BigInt64Array(60);
FuzzerInjectionPoint(4);
        Object.defineProperty(v7, "useGrouping", { writable: true, configurable: true, enumerable: true, value: "undefined" });
FuzzerInjectionPoint(5);
        try { v7.toLocaleString(3, v7); } catch (e) {}
FuzzerInjectionPoint(6);
        return a2;
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
v9.p("undefined", "undefined", v9, v9);