
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = [6.773260585847232e+307,-2.450083510004788,-1.0];
FuzzerInjectionPoint(2);
function f6() {
FuzzerInjectionPoint(3);
    return Symbol;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(v5, Symbol.toPrimitive, { enumerable: true, get: f6 });
FuzzerInjectionPoint(6);
function f8(a9) {
FuzzerInjectionPoint(7);
    const v10 = { h: a9, [v5]: 826701.2307616053 };
FuzzerInjectionPoint(8);
    return a9;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f8(-163530867);
FuzzerInjectionPoint(11);
f8(127);
FuzzerInjectionPoint(12);
f8(-4294967295);
FuzzerInjectionPoint(13);