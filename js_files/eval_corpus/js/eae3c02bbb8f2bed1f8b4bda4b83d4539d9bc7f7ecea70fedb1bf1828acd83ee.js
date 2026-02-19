
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = `
FuzzerInjectionPoint(3);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
    `;
FuzzerInjectionPoint(5);
    return v1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v3 = /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(8);
v3[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(9);
const v8 = Int32Array.constructor;
FuzzerInjectionPoint(10);
try { v8(v3, -2147483649); } catch (e) {}
FuzzerInjectionPoint(11);