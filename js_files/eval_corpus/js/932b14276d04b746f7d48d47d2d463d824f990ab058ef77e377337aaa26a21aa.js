
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v16 = {

    [""]: 1024,

    get f() {
FuzzerInjectionPoint(7);
        function* f9(a10, a11, a12) {
FuzzerInjectionPoint(8);
            yield* Int8Array;
FuzzerInjectionPoint(9);
            return f9;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        const v13 = f9();
FuzzerInjectionPoint(12);
        try { F1.toArray(v13); } catch (e) {}
FuzzerInjectionPoint(13);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(14);
        return Int8Array;
FuzzerInjectionPoint(15);
    },

};
FuzzerInjectionPoint(17);
const v17 = { ...v16 };