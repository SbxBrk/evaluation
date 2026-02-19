
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v4 = new SharedArrayBuffer(4008);
FuzzerInjectionPoint(4);
    const v6 = new Uint8Array(v4);
FuzzerInjectionPoint(5);
    const v11 = {

        toString(a8, a9) {
FuzzerInjectionPoint(7);
            a8.sort();
FuzzerInjectionPoint(8);
            return F0;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    v11.toString(v6);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F0();