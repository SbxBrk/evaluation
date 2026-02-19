
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(?<a>(?<b>(?<c>(?<d>.).).).)/mv;
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    Math.ceil(v0);
FuzzerInjectionPoint(4);
    return f3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(SharedArrayBuffer, Symbol.iterator, { configurable: true, get: f3 });
FuzzerInjectionPoint(7);
function f10(a11) {
FuzzerInjectionPoint(8);
    let v12;
FuzzerInjectionPoint(9);
    try { v12 = Uint16Array.filter(1000, ...SharedArrayBuffer, -1060324911); } catch (e) {}
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(11);
    return v12;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f10(SharedArrayBuffer);
FuzzerInjectionPoint(14);
f10(1000);
FuzzerInjectionPoint(15);
f10();
FuzzerInjectionPoint(16);