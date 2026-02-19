
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3) {
FuzzerInjectionPoint(5);
    const v6 = ("string").constructor.prototype;
FuzzerInjectionPoint(6);
    v6[Symbol.toPrimitive] = Symbol;
FuzzerInjectionPoint(7);
    const v9 = Array(v6);
FuzzerInjectionPoint(8);
    v9.length = 2147483649;
FuzzerInjectionPoint(9);
    return JSON.stringify(Array, v9);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(12);
try { ("p").anchor(f0); } catch (e) {}
FuzzerInjectionPoint(13);