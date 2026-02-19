
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v10 = {

        toString(a6, a7, a8, a9) {
FuzzerInjectionPoint(4);
            return -43102n;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    return v10;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = f1();
FuzzerInjectionPoint(10);
let v12 = {};
FuzzerInjectionPoint(11);
function f13(a14) {
FuzzerInjectionPoint(12);
    Uint8Array.maximumFractionDigits = v11;
FuzzerInjectionPoint(13);
    let v18;
FuzzerInjectionPoint(14);
    try { v18 = (1).toLocaleString(undefined, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(15);
    return v18;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
v12[Symbol.toPrimitive] = f13;
FuzzerInjectionPoint(18);
v12--;