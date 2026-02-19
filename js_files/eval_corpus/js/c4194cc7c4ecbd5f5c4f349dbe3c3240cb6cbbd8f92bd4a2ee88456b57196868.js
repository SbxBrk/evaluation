
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v12 = {

    ["undefined"]: 2.2250738585072014e-308,

    get f() {
FuzzerInjectionPoint(4);
        const v4 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
        const v7 = Int32Array.constructor;
FuzzerInjectionPoint(6);
        let v8;
FuzzerInjectionPoint(7);
        try { v8 = v7(v4, -2147483649, BigUint64Array, v7); } catch (e) {}
FuzzerInjectionPoint(8);
        v8 ?? v8;
FuzzerInjectionPoint(9);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(10);
        return v8;
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
const v13 = { ...v12 };