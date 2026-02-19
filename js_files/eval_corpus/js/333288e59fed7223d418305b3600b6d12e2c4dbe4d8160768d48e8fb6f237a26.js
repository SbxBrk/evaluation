
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    class C3 {

    }
FuzzerInjectionPoint(5);
    return C3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v0.toString = f1;
FuzzerInjectionPoint(8);
const v4 = /zg/mdv;
FuzzerInjectionPoint(9);
Uint8Array.flags = v0;
FuzzerInjectionPoint(10);
const v8 = v4[Symbol.split];
FuzzerInjectionPoint(11);
try { v8.call(Uint8Array); } catch (e) {}