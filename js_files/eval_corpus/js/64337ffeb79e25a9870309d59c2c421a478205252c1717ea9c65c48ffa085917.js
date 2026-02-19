
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v10 = {

    toString(a1, a2, a3, a4) {
FuzzerInjectionPoint(3);
        const v7 = new SharedArrayBuffer(2213);
FuzzerInjectionPoint(4);
        new Uint32Array(v7);
FuzzerInjectionPoint(5);
        return a3;
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
function f11() {
FuzzerInjectionPoint(9);
    return f11;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f12() {
FuzzerInjectionPoint(12);
    v10["toString"]();
FuzzerInjectionPoint(13);
    return f12;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f11[Symbol.toPrimitive] = f12;
FuzzerInjectionPoint(16);
const v18 = new Date();
FuzzerInjectionPoint(17);
try { v18.setUTCMinutes(f11); } catch (e) {}