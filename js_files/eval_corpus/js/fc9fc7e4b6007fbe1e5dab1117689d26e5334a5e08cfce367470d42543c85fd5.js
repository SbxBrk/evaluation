
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v19 = {

    valueOf(a3) {
FuzzerInjectionPoint(3);
        const v7 = new SharedArrayBuffer(8, { maxByteLength: 153 });
FuzzerInjectionPoint(4);
        function F8(a10, a11, a12, a13) {
FuzzerInjectionPoint(5);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
            const v16 = new Int16Array(v7);
FuzzerInjectionPoint(7);
            v16.constructor = Float64Array;
FuzzerInjectionPoint(8);
            v16.slice();
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        new F8();
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
v19.valueOf();