
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v4 = Array(122);
FuzzerInjectionPoint(3);
    v4.fill(f0);
FuzzerInjectionPoint(4);
    const v6 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(5);
    const v7 = { __proto__: v4, ...v6 };
FuzzerInjectionPoint(6);
    const v8 = v7.toLocaleString();
FuzzerInjectionPoint(7);
    v8.match(v8);
FuzzerInjectionPoint(8);
    return v7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f10() {
FuzzerInjectionPoint(11);
    return /((?<a>.)X?)/dvsgy;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Object.defineProperty(f0, "toString", { writable: true, enumerable: true, value: f10 });
FuzzerInjectionPoint(14);
try { f0(); } catch (e) {}
FuzzerInjectionPoint(15);