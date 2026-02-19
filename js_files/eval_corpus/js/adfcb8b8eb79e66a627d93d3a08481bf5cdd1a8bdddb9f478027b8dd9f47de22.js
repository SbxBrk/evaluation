
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /zg/mdv;
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        this();
FuzzerInjectionPoint(5);
        return f1;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    function f7(a8) {
FuzzerInjectionPoint(8);
        return a8;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    Object.defineProperty(a2, "exec", { configurable: true, get: f4, set: f7 });
FuzzerInjectionPoint(11);
    return a2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1[Symbol.species] = f1;
FuzzerInjectionPoint(14);
Uint8Array.constructor = f1;
FuzzerInjectionPoint(15);
const v13 = v0[Symbol.split];
FuzzerInjectionPoint(16);
try { v13.call(Uint8Array); } catch (e) {}
FuzzerInjectionPoint(17);