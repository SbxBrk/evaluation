
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-128,-1,1073741825];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(f1, "getPrototypeOf", { writable: true, configurable: true, enumerable: true, value: v0 });
FuzzerInjectionPoint(6);
const v3 = { __proto__: f1 };
FuzzerInjectionPoint(7);
function f4(a5) {
FuzzerInjectionPoint(8);
    return constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
v3.get = f4;
FuzzerInjectionPoint(11);
const v10 = new Proxy(Proxy, v3);
FuzzerInjectionPoint(12);
try { v10.bind(Proxy, f4); } catch (e) {}
FuzzerInjectionPoint(13);