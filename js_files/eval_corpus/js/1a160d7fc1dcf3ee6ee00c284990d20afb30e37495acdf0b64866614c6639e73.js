
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return { ..."setUTCMilliseconds" };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = f0();
FuzzerInjectionPoint(5);
const v4 = f0();
FuzzerInjectionPoint(6);
const v5 = v4[12];
FuzzerInjectionPoint(7);
v5.split;
FuzzerInjectionPoint(8);
const v13 = {

    n(a8, a9, a10) {
FuzzerInjectionPoint(10);
        const v11 = v4.__proto__;
FuzzerInjectionPoint(11);
        v11.f = v11;
FuzzerInjectionPoint(12);
        v3.toString(v5, a8, this, f0, a9);
FuzzerInjectionPoint(13);
        return v4;
FuzzerInjectionPoint(14);
    },

};
FuzzerInjectionPoint(16);
v13.n();