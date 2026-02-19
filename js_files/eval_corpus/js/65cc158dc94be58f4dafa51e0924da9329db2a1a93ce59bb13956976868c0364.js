
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = "9007199254740990";
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = `
FuzzerInjectionPoint(4);
        v0 = "beiZD";
FuzzerInjectionPoint(5);
    `;
FuzzerInjectionPoint(6);
    return v3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v4 = /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(9);
v4[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(10);
const v9 = Int32Array.constructor;
FuzzerInjectionPoint(11);
try { v9(v4, -2147483649); } catch (e) {}
FuzzerInjectionPoint(12);